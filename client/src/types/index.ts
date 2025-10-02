export interface FormData {
  name: string;
  phoneNumber: string;
  cuetScore: string;
  gender: string;
  category: string;
  preferredCourse: string;
  dreamCollege: string;
}

export interface College {
  college_name: string;
  program_name: string;
  required_score: number;
}

export interface PredictionGroup {
  priority: string;
  colleges: College[];
}

export interface PredictionResponse {
  success: boolean;
  predictions: PredictionGroup[];
  studentInfo: {
    cuetScore: number;
    gender: string;
    category: string;
    preferredCourse: string;
    dreamCollege: string;
  };
}

export interface CourseResponse {
  success: boolean;
  courses: string[];
}