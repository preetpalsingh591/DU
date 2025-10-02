import React, { useState, useEffect } from 'react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './components/ui/select';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Loader2, BookOpen } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './components/ui/alert';
import Header from './components/Header';
import Footer from './components/Footer';
import { API_BASE_URL } from './config/api';
import { FormData, PredictionResponse, CourseResponse } from './types';

const DUPredictor: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phoneNumber: '',
    cuetScore: '',
    gender: '',
    category: '',
    preferredCourse: '',
    dreamCollege: '',
  });

  const [courseOptions, setCourseOptions] = useState<string[]>([]);
  const [predictions, setPredictions] = useState<PredictionResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [courseSearch, setCourseSearch] = useState('');

  useEffect(() => {
    async function fetchCourses() {
      try {
        const res = await fetch(`${API_BASE_URL}/courses`);
        const data: CourseResponse = await res.json();
        if (data.success && Array.isArray(data.courses)) {
          setCourseOptions(data.courses);
        }
      } catch (err) {
        console.error('Failed to fetch courses:', err);
      }
    }
    fetchCourses();
  }, []);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handlePredict = async () => {
    if (
      !formData.name ||
      !formData.phoneNumber ||
      !formData.cuetScore ||
      !formData.gender ||
      !formData.category ||
      !formData.preferredCourse
    ) {
      setError(
        'Please fill in all required fields (Name, Phone Number, CUET Score, Gender, Category, Preferred Course)',
      );
      return;
    }
    if (Number(formData.cuetScore) < 0 || Number(formData.cuetScore) > 1250) {
      setError('CUET Score must be between 0 and 1250');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await fetch(`${API_BASE_URL}/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const response = await fetch(`${API_BASE_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result: PredictionResponse = await response.json();
      if (result.success) {
        setPredictions(result);
        setShowResults(true);
      } else {
        setError('Failed to get predictions');
      }
    } catch (err) {
      setError('Network error. Please try again.');
      console.error('Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getPriorityTitle = (priority: string) => {
    switch (priority) {
      case 'Dream College - Qualified':
        return '🎯 Dream College - Qualified';
      case 'Dream College - Reach':
        return '⚠️ Dream College - Reach';
      case 'Preferred Course - Qualified':
        return '📚 Preferred Course - Qualified Colleges';
      case 'Preferred Course - Reach':
        return '⚠️ Preferred Course - Reach';
      case 'Other Qualified Colleges':
        return '🏆 Other Qualified Colleges';
      default:
        return 'College Predictions';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="w-full sticky top-0 z-50 bg-transparent flex justify-center">
        <Header />
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8 flex-grow">
        <div
          className={`grid gap-8 max-w-7xl mx-auto ${
            showResults
              ? 'grid-cols-1 lg:grid-cols-10'
              : 'grid-cols-1 justify-center'
          }`}
        >
          {/* Form Container */}
          <section
            className={`${
              showResults ? 'col-span-1 lg:col-span-4' : 'mx-auto max-w-md'
            }`}
          >
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-blue-600" />
                  Student Details
                </CardTitle>
                <CardDescription>
                  Enter your details to get personalized college predictions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phoneNumber">Phone Number *</Label>
                  <Input
                    id="phoneNumber"
                    type="tel"
                    placeholder="Your phone number"
                    value={formData.phoneNumber}
                    onChange={(e) =>
                      handleInputChange('phoneNumber', e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cuetScore">CUET Score *</Label>
                  <Input
                    id="cuetScore"
                    type="number"
                    placeholder="e.g., 340"
                    value={formData.cuetScore}
                    onChange={(e) =>
                      handleInputChange('cuetScore', e.target.value)
                    }
                    min="0"
                    max="1250"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Gender *</Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(value) =>
                      handleInputChange('gender', value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) =>
                      handleInputChange('category', value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UR">UR (Unreserved)</SelectItem>
                      <SelectItem value="OBC">
                        OBC (Other Backward Classes)
                      </SelectItem>
                      <SelectItem value="SC">SC (Scheduled Caste)</SelectItem>
                      <SelectItem value="ST">ST (Scheduled Tribe)</SelectItem>
                      <SelectItem value="EWS">
                        EWS (Economically Weaker Section)
                      </SelectItem>
                      <SelectItem value="PwBD">
                        PwBD (Persons with Benchmark Disability)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="preferredCourse">
                    Preferred Course/Stream *
                  </Label>
                  <div className="space-y-2">
                    <Select
                      value={formData.preferredCourse}
                      onValueChange={(value) =>
                        handleInputChange('preferredCourse', value)
                      }
                    >
                      <SelectTrigger className="space-y-2">
                        <SelectValue placeholder="Select preferred course" />
                      </SelectTrigger>
                      <SelectContent className="max-h-96">
                        {/* Course search input */}
                        <div className="sticky top-0 z-10 bg-white px-2 pt-2 mb-1">
                          <input
                            type="text"
                            className="w-full border rounded px-2 py-1 mb-2 text-base focus:outline-none"
                            placeholder="Search course..."
                            value={courseSearch}
                            onChange={(e) => setCourseSearch(e.target.value)}
                            autoFocus
                          />
                        </div>
                        {courseOptions.length > 0 ? (
                          courseOptions
                            .filter((c) =>
                              c
                                .toLowerCase()
                                .includes(courseSearch.toLowerCase()),
                            )
                            .map((course, index) => (
                              <SelectItem key={index} value={course}>
                                {course}
                              </SelectItem>
                            ))
                        ) : (
                          <SelectItem disabled value="">No courses available</SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dreamCollege">Dream College (Optional)</Label>
                  <Input
                    id="dreamCollege"
                    placeholder="e.g., Lady Shri Ram College"
                    value={formData.dreamCollege}
                    onChange={(e) =>
                      handleInputChange('dreamCollege', e.target.value)
                    }
                  />
                </div>

                {error && (
                  <Alert variant="destructive">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <Button
                  onClick={handlePredict}
                  disabled={loading}
                  className="w-full bg-orange-400 hover:bg-orange-500"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Predicting...
                    </>
                  ) : (
                    'Get Predictions'
                  )}
                </Button>
                <p className="text-sm text-gray-500 text-center">
                  * Required fields
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Results Container - ONLY scrollable area */}
          {showResults && predictions && (
            <section
              className="col-span-1 lg:col-span-6 flex flex-col gap-6 overflow-y-auto"
              style={{
                maxHeight: 'calc(200vh - 160px)', // leave room for header/footer height
                scrollbarWidth: 'thin',
                scrollbarColor: '#cbd5e1 transparent',
              }}
            >
              {predictions.predictions.map((group, idx) => (
                <Card key={idx}>
                  <CardHeader>
                    <CardTitle>{getPriorityTitle(group.priority)}</CardTitle>
                    <CardDescription>{group.priority}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {group.colleges.length > 0 ? (
                      group.colleges.map((college, cidx) => {
                        const scoreDifference =
                          predictions.studentInfo.cuetScore -
                          parseFloat(college.required_score.toString());

                        return (
                          <div
                            key={cidx}
                            className="border rounded-lg p-4 hover:bg-gray-50 transition-colors mb-4"
                          >
                            <div className="flex justify-between items-start mb-4">
                              <div className="flex-1">
                                <h4 className="font-semibold text-lg text-gray-900 mb-1">
                                  🏛️ {college.college_name || 'College Name Not Available'}
                                </h4>
                                <p className="text-blue-600 font-medium text-base">
                                  📖 {college.program_name || 'Program Name Not Available'}
                                </p>
                              </div>
                              <div className="text-right">
                                <Badge
                                  variant={
                                    scoreDifference >= 50
                                      ? 'default'
                                      : scoreDifference >= 0
                                      ? 'secondary'
                                      : 'destructive'
                                  }
                                >
                                  {scoreDifference >= 50
                                    ? 'Safe'
                                    : scoreDifference >= 0
                                    ? 'Possible'
                                    : 'Reach'}
                                </Badge>
                              </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4 text-sm bg-gray-50 p-3 rounded-lg">
                              <div className="text-center">
                                <span className="text-gray-600 block text-xs font-medium">
                                  Required Score:
                                </span>
                                <div className="font-bold text-lg text-gray-900">
                                  {parseFloat(college.required_score.toString()).toFixed(1)}
                                </div>
                              </div>
                              <div className="text-center">
                                <span className="text-gray-600 block text-xs font-medium">
                                  Your Score:
                                </span>
                                <div className="font-bold text-lg text-blue-600">
                                  {predictions.studentInfo.cuetScore}
                                </div>
                              </div>
                              <div className="text-center">
                                <span className="text-gray-600 block text-xs font-medium">
                                  Difference:
                                </span>
                                <div
                                  className={`font-bold text-lg ${
                                    scoreDifference >= 0
                                      ? 'text-green-600'
                                      : 'text-red-600'
                                  }`}
                                >
                                  {scoreDifference >= 0 ? '+' : ''}
                                  {scoreDifference.toFixed(1)}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        No colleges found for this category.
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DUPredictor;