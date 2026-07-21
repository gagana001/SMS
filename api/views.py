from rest_framework import generics
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter,OrderingFilter
from django.db.models import Avg
from students.models import Student, Department, Course

from .serializers import (
    StudentSerializer,
    StudentWriteSerializer,
    UserSerializer,
    DepartmentSerializer,
    courseSerializer,
)

from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response


class StudentListCreateAPI(generics.ListCreateAPIView):

    permission_classes=[IsAuthenticated]

    queryset = Student.objects.select_related(
        "user",
        "department",
    ).prefetch_related("courses")

    filter_backends=[
        DjangoFilterBackend,
        SearchFilter,
        OrderingFilter
    ]

    filterset_fields=["gender","department",]

    search_fields=["user__first_name",
                   "user__last_name",
                   "user__email",
                   "department__name"]
    
    ordering_fields=["cgpa",
                     "dob",
                     "user__first_name"]
    
    ordering=["user__first_name"]

    def get_serializer_class(self):

        if self.request.method == "POST":
            return StudentWriteSerializer

        return StudentSerializer


class StudentRetrieveUpdateDestroyAPI(
    generics.RetrieveUpdateDestroyAPIView
):
    
    permission_classes=[IsAuthenticated]

    queryset = Student.objects.select_related(
        "user",
        "department"
    ).prefetch_related("courses")

    def get_serializer_class(self):

        if self.request.method in ["PUT", "PATCH"]:
            return StudentWriteSerializer

        return StudentSerializer


class DashbaordAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        total_students = Student.objects.filter(user__role='STUDENT').count()
        total_departments = Department.objects.count()
        total_courses = Course.objects.count()
        avg_cgpa = Student.objects.filter(user__role='STUDENT').aggregate(Avg('cgpa'))['cgpa__avg'] or 0.0

        return Response({
            "total_students": total_students,
            "total_departments": total_departments,
            "total_courses": total_courses,
            "average_cgpa": round(avg_cgpa, 2)
        })


class ProfileAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response(serializer.data)


class DepartmentListCreateAPI(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated]
    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer


class DepartmentRetrieveUpdateDestroyAPI(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated]
    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer


class CourseListCreateAPI(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated]
    queryset = Course.objects.all()
    serializer_class = courseSerializer


class CourseRetrieveUpdateDestroyAPI(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsAuthenticated]
    queryset = Course.objects.all()
    serializer_class = courseSerializer

