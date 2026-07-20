from django.urls import path

from .views import (
    StudentListCreateAPI,
    StudentRetrieveUpdateDestroyAPI,
    DashbaordAPIView,
    ProfileAPIView,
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
    )
    

    

]