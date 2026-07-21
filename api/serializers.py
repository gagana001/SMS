from rest_framework import serializers
from students.models import Student, Department,Course
from accounts.models import CustomUser

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=False)

    class Meta:
        model = CustomUser
        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "phone",
            "role",
            "password",
        ]


class DepartmentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Department
        fields = "__all__"
        
class courseSerializer(serializers.ModelSerializer):

    class Meta:
        model = Course
        fields = "__all__"


class StudentSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    department = DepartmentSerializer(read_only=True)
    courses = courseSerializer(many=True)

    class Meta:
        model = Student
        fields = [
            "id",
            "user",
            "dob",
            "gender",
            "cgpa",
            "photo",
            "department",
            "courses",

        ]

class StudentWriteSerializer(serializers.ModelSerializer):
    user = UserSerializer()

    class Meta:
        model = Student
        fields = [
            "id",
            "user",
            "dob",
            "gender",
            "cgpa",
            "photo",
            "department",
            "courses",
        ]

    def to_internal_value(self, data):
        # Handle QueryDict / multipart/form-data for nested user and list courses
        if hasattr(data, 'dict'):
            raw_data = data.dict()
            user_data = {}
            for key in list(raw_data.keys()):
                if key.startswith('user.'):
                    sub_key = key.split('.')[1]
                    user_data[sub_key] = raw_data.pop(key)
            if user_data:
                raw_data['user'] = user_data
            
            # Courses getlist
            if hasattr(data, 'getlist'):
                courses_list = data.getlist('courses') or data.getlist('courses[]')
                if courses_list:
                    # In python, raw_data['courses'] must be set as list of ints
                    raw_data['courses'] = [int(x) for x in courses_list if x]
            data = raw_data
        return super().to_internal_value(data)

    def create(self, validated_data):
        user_data = validated_data.pop("user")
        password = user_data.pop("password", "student123")
        user = CustomUser.objects.create_user(**user_data, role="STUDENT")
        user.set_password(password)
        user.save()
        
        courses = validated_data.pop("courses", [])
        student = Student.objects.create(user=user, **validated_data)
        student.courses.set(courses)
        return student

    def update(self, instance, validated_data):
        user_data = validated_data.pop("user", None)
        if user_data:
            user = instance.user
            for attr, value in user_data.items():
                if attr == 'password':
                    user.set_password(value)
                else:
                    setattr(user, attr, value)
            user.save()
            
        courses = validated_data.pop("courses", None)
        if courses is not None:
            instance.courses.set(courses)
            
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        return instance