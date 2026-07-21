from django.urls import path

from .views import (
    StudentListCreateAPI,
    StudentRetrieveUpdateDestroyAPI,
    DashbaordAPIView,
    ProfileAPIView,
    DepartmentListCreateAPI,
    DepartmentRetrieveUpdateDestroyAPI,
    CourseListCreateAPI,
    CourseRetrieveUpdateDestroyAPI,
)

urlpatterns = [

    path(
        "students/",
        StudentListCreateAPI.as_view(),
        name="student_api",
    ),

    path(
        "students/<int:pk>/",
        StudentRetrieveUpdateDestroyAPI.as_view(),
        name="student_api_detail",
    ),
    
    path(
        "dashboard/",
        DashbaordAPIView.as_view(),
        name="Dashbaord_api",
    ),
    
    path(
        "profile/",
        ProfileAPIView.as_view(),
        name="profile_api",
    ),

    path(
        "departments/",
        DepartmentListCreateAPI.as_view(),
        name="department_api",
    ),

    path(
        "departments/<int:pk>/",
        DepartmentRetrieveUpdateDestroyAPI.as_view(),
        name="department_api_detail",
    ),

    path(
        "courses/",
        CourseListCreateAPI.as_view(),
        name="course_api",
    ),

    path(
        "courses/<int:pk>/",
        CourseRetrieveUpdateDestroyAPI.as_view(),
        name="course_api_detail",
    ),

]