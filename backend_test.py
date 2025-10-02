#!/usr/bin/env python3
"""
DU Predictor Express.js Backend API Testing Suite
Tests all API endpoints for the migrated Express.js backend with PostgreSQL
"""

import requests
import json
import sys
from typing import Dict, Any, List
import time

# Backend URL from client config
BASE_URL = "http://localhost:8000/api"

class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    ENDC = '\033[0m'
    BOLD = '\033[1m'

def print_success(message: str):
    print(f"{Colors.GREEN}✅ {message}{Colors.ENDC}")

def print_error(message: str):
    print(f"{Colors.RED}❌ {message}{Colors.ENDC}")

def print_warning(message: str):
    print(f"{Colors.YELLOW}⚠️  {message}{Colors.ENDC}")

def print_info(message: str):
    print(f"{Colors.BLUE}ℹ️  {message}{Colors.ENDC}")

def print_header(message: str):
    print(f"\n{Colors.BOLD}{Colors.BLUE}{'='*60}{Colors.ENDC}")
    print(f"{Colors.BOLD}{Colors.BLUE}{message}{Colors.ENDC}")
    print(f"{Colors.BOLD}{Colors.BLUE}{'='*60}{Colors.ENDC}")

class DUPredictorAPITester:
    def __init__(self):
        self.base_url = BASE_URL
        self.test_results = {
            'passed': 0,
            'failed': 0,
            'warnings': 0,
            'details': []
        }
        
    def log_result(self, test_name: str, passed: bool, message: str, is_warning: bool = False):
        """Log test result"""
        if is_warning:
            self.test_results['warnings'] += 1
            print_warning(f"{test_name}: {message}")
        elif passed:
            self.test_results['passed'] += 1
            print_success(f"{test_name}: {message}")
        else:
            self.test_results['failed'] += 1
            print_error(f"{test_name}: {message}")
            
        self.test_results['details'].append({
            'test': test_name,
            'passed': passed,
            'message': message,
            'warning': is_warning
        })

    def test_health_check(self):
        """Test GET /api - Health check endpoint"""
        print_header("Testing Health Check Endpoint")
        
        try:
            response = requests.get(f"{self.base_url}/", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if 'message' in data and 'status' in data:
                    self.log_result("Health Check", True, f"Server is running - {data['message']}")
                    return True
                else:
                    self.log_result("Health Check", False, "Response missing required fields")
                    return False
            else:
                self.log_result("Health Check", False, f"HTTP {response.status_code}: {response.text}")
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_result("Health Check", False, f"Connection error: {str(e)}")
            return False

    def test_database_connection(self):
        """Test GET /api/test-connection - Database connection test"""
        print_header("Testing Database Connection")
        
        try:
            response = requests.get(f"{self.base_url}/test-connection", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if data.get('success') and 'timestamp' in data:
                    self.log_result("Database Connection", True, f"PostgreSQL connected - {data['message']}")
                    return True
                else:
                    self.log_result("Database Connection", False, "Invalid response format")
                    return False
            else:
                self.log_result("Database Connection", False, f"HTTP {response.status_code}: {response.text}")
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_result("Database Connection", False, f"Connection error: {str(e)}")
            return False

    def test_courses_endpoint(self):
        """Test GET /api/courses - Get all available courses"""
        print_header("Testing Courses Endpoint")
        
        try:
            response = requests.get(f"{self.base_url}/courses", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if data.get('success') and 'courses' in data:
                    courses = data['courses']
                    if isinstance(courses, list) and len(courses) > 0:
                        self.log_result("Courses Fetch", True, f"Retrieved {len(courses)} courses")
                        
                        # Check for expected courses
                        expected_courses = ["B.Com (Hons.)", "B.A. (Hons.) English", "B.Sc. (Hons.) Mathematics"]
                        found_courses = [course for course in expected_courses if course in courses]
                        if found_courses:
                            self.log_result("Course Data Validation", True, f"Found expected courses: {found_courses}")
                        else:
                            self.log_result("Course Data Validation", False, "No expected courses found in response")
                        
                        return True
                    else:
                        self.log_result("Courses Fetch", False, "No courses returned or invalid format")
                        return False
                else:
                    self.log_result("Courses Fetch", False, "Invalid response format")
                    return False
            else:
                self.log_result("Courses Fetch", False, f"HTTP {response.status_code}: {response.text}")
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_result("Courses Fetch", False, f"Connection error: {str(e)}")
            return False

    def test_leads_submission(self):
        """Test POST /api/leads - Submit student lead data"""
        print_header("Testing Leads Submission")
        
        # Test valid lead submission
        valid_lead = {
            "name": "Priya Sharma",
            "phoneNumber": "9876543210",
            "cuetScore": 600,
            "gender": "Female",
            "category": "UR",
            "preferredCourse": "B.Com (Hons.)",
            "dreamCollege": "Lady Shri Ram College"
        }
        
        try:
            response = requests.post(
                f"{self.base_url}/leads",
                json=valid_lead,
                headers={'Content-Type': 'application/json'},
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                if data.get('success'):
                    self.log_result("Valid Lead Submission", True, "Lead submitted successfully")
                else:
                    self.log_result("Valid Lead Submission", False, "Success flag not set")
            else:
                self.log_result("Valid Lead Submission", False, f"HTTP {response.status_code}: {response.text}")
                
        except requests.exceptions.RequestException as e:
            self.log_result("Valid Lead Submission", False, f"Connection error: {str(e)}")

        # Test invalid lead submission (missing required fields)
        invalid_lead = {
            "name": "Test Student",
            "phoneNumber": "1234567890"
            # Missing required fields
        }
        
        try:
            response = requests.post(
                f"{self.base_url}/leads",
                json=invalid_lead,
                headers={'Content-Type': 'application/json'},
                timeout=10
            )
            
            if response.status_code == 400:
                data = response.json()
                if not data.get('success') and 'error' in data:
                    self.log_result("Invalid Lead Validation", True, "Properly rejected invalid lead")
                else:
                    self.log_result("Invalid Lead Validation", False, "Invalid response format for error")
            else:
                self.log_result("Invalid Lead Validation", False, f"Expected 400, got {response.status_code}")
                
        except requests.exceptions.RequestException as e:
            self.log_result("Invalid Lead Validation", False, f"Connection error: {str(e)}")

    def test_prediction_endpoint(self):
        """Test POST /api/predict - Get college predictions"""
        print_header("Testing Prediction Endpoint")
        
        # Test valid prediction request
        valid_prediction = {
            "cuetScore": 600,
            "gender": "Female",
            "category": "UR",
            "preferredCourse": "B.Com (Hons.)",
            "dreamCollege": "Lady Shri Ram College"
        }
        
        try:
            response = requests.post(
                f"{self.base_url}/predict",
                json=valid_prediction,
                headers={'Content-Type': 'application/json'},
                timeout=15
            )
            
            if response.status_code == 200:
                data = response.json()
                if data.get('success') and 'predictions' in data and 'studentInfo' in data:
                    predictions = data['predictions']
                    student_info = data['studentInfo']
                    
                    self.log_result("Valid Prediction", True, f"Prediction generated with {len(predictions)} categories")
                    
                    # Validate student info
                    if student_info.get('cuetScore') == 600:
                        self.log_result("Student Info Validation", True, "Student info correctly returned")
                    else:
                        self.log_result("Student Info Validation", False, "Student info mismatch")
                    
                    # Check prediction structure
                    if predictions and isinstance(predictions, list):
                        for pred in predictions:
                            if 'priority' in pred and 'colleges' in pred:
                                self.log_result("Prediction Structure", True, f"Found {pred['priority']} with {len(pred['colleges'])} colleges")
                                break
                        else:
                            self.log_result("Prediction Structure", False, "Invalid prediction structure")
                    else:
                        self.log_result("Prediction Structure", False, "No predictions returned")
                        
                else:
                    self.log_result("Valid Prediction", False, "Invalid response format")
                    
        except requests.exceptions.RequestException as e:
            self.log_result("Valid Prediction", False, f"Connection error: {str(e)}")

        # Test edge cases
        edge_cases = [
            {"cuetScore": -10, "gender": "Male", "category": "UR", "preferredCourse": "B.Com (Hons.)", "expected": "negative score"},
            {"cuetScore": 1300, "gender": "Female", "category": "UR", "preferredCourse": "B.Com (Hons.)", "expected": "score > 1250"},
            {"gender": "Male", "category": "UR", "preferredCourse": "B.Com (Hons.)", "expected": "missing cuetScore"},
        ]
        
        for i, case in enumerate(edge_cases):
            expected = case.pop('expected')
            try:
                response = requests.post(
                    f"{self.base_url}/predict",
                    json=case,
                    headers={'Content-Type': 'application/json'},
                    timeout=10
                )
                
                if response.status_code == 400:
                    data = response.json()
                    if 'error' in data:
                        self.log_result(f"Edge Case {i+1} ({expected})", True, "Properly validated input")
                    else:
                        self.log_result(f"Edge Case {i+1} ({expected})", False, "Missing error message")
                else:
                    self.log_result(f"Edge Case {i+1} ({expected})", False, f"Expected 400, got {response.status_code}")
                    
            except requests.exceptions.RequestException as e:
                self.log_result(f"Edge Case {i+1} ({expected})", False, f"Connection error: {str(e)}")

    def test_different_categories(self):
        """Test predictions for different categories"""
        print_header("Testing Different Categories")
        
        categories = ["UR", "OBC", "SC", "ST", "EWS", "PwBD"]
        
        for category in categories:
            test_data = {
                "cuetScore": 650,
                "gender": "Male",
                "category": category,
                "preferredCourse": "B.Com (Hons.)",
                "dreamCollege": "Shri Ram College of Commerce"
            }
            
            try:
                response = requests.post(
                    f"{self.base_url}/predict",
                    json=test_data,
                    headers={'Content-Type': 'application/json'},
                    timeout=10
                )
                
                if response.status_code == 200:
                    data = response.json()
                    if data.get('success'):
                        self.log_result(f"Category {category}", True, "Prediction successful")
                    else:
                        self.log_result(f"Category {category}", False, "Prediction failed")
                else:
                    self.log_result(f"Category {category}", False, f"HTTP {response.status_code}")
                    
            except requests.exceptions.RequestException as e:
                self.log_result(f"Category {category}", False, f"Connection error: {str(e)}")

    def test_404_handling(self):
        """Test 404 error handling"""
        print_header("Testing 404 Error Handling")
        
        try:
            response = requests.get(f"{self.base_url}/nonexistent-endpoint", timeout=10)
            
            if response.status_code == 404:
                data = response.json()
                if 'error' in data:
                    self.log_result("404 Handling", True, "Properly handles non-existent routes")
                else:
                    self.log_result("404 Handling", False, "404 response missing error message")
            else:
                self.log_result("404 Handling", False, f"Expected 404, got {response.status_code}")
                
        except requests.exceptions.RequestException as e:
            self.log_result("404 Handling", False, f"Connection error: {str(e)}")

    def run_all_tests(self):
        """Run all API tests"""
        print_header("DU Predictor Express.js Backend API Testing")
        print_info(f"Testing backend at: {self.base_url}")
        
        # Run tests in logical order
        server_running = self.test_health_check()
        if not server_running:
            print_error("Server not running. Aborting remaining tests.")
            return self.generate_report()
            
        db_connected = self.test_database_connection()
        if not db_connected:
            print_warning("Database connection failed. Some tests may fail.")
            
        self.test_courses_endpoint()
        self.test_leads_submission()
        self.test_prediction_endpoint()
        self.test_different_categories()
        self.test_404_handling()
        
        return self.generate_report()

    def generate_report(self):
        """Generate final test report"""
        print_header("TEST SUMMARY")
        
        total_tests = self.test_results['passed'] + self.test_results['failed']
        
        print(f"{Colors.BOLD}Total Tests: {total_tests}{Colors.ENDC}")
        print_success(f"Passed: {self.test_results['passed']}")
        print_error(f"Failed: {self.test_results['failed']}")
        print_warning(f"Warnings: {self.test_results['warnings']}")
        
        if self.test_results['failed'] > 0:
            print_header("FAILED TESTS DETAILS")
            for detail in self.test_results['details']:
                if not detail['passed'] and not detail['warning']:
                    print_error(f"❌ {detail['test']}: {detail['message']}")
        
        success_rate = (self.test_results['passed'] / total_tests * 100) if total_tests > 0 else 0
        print(f"\n{Colors.BOLD}Success Rate: {success_rate:.1f}%{Colors.ENDC}")
        
        return {
            'success_rate': success_rate,
            'total_tests': total_tests,
            'passed': self.test_results['passed'],
            'failed': self.test_results['failed'],
            'warnings': self.test_results['warnings'],
            'details': self.test_results['details']
        }

if __name__ == "__main__":
    tester = DUPredictorAPITester()
    results = tester.run_all_tests()
    
    # Exit with error code if tests failed
    if results['failed'] > 0:
        sys.exit(1)
    else:
        sys.exit(0)