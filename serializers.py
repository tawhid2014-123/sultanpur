"""
Django REST Framework Serializers
Sultanpur High School ERP
"""

from rest_framework import serializers
from .models import (
    Teacher, Student, Notice, Exam, Subject,
    Result, Attendance, GalleryEvent, GalleryPhoto, SchoolClass
)


class TeacherSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Teacher
        fields = [
            "id", "full_name", "full_name_bn", "designation",
            "subject", "subject_bn", "photo", "email",
            "joining_date", "is_active", "order",
        ]


class SchoolClassSerializer(serializers.ModelSerializer):
    class_teacher_name = serializers.CharField(
        source="class_teacher.full_name", read_only=True
    )

    class Meta:
        model  = SchoolClass
        fields = ["id", "name", "name_bn", "section", "class_teacher_name"]


class StudentListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for list views."""
    class_name = serializers.CharField(source="school_class.name", read_only=True)

    class Meta:
        model  = Student
        fields = ["id", "student_id", "full_name", "full_name_bn",
                  "gender", "roll_number", "class_name", "photo", "is_active"]


class StudentDetailSerializer(serializers.ModelSerializer):
    """Full serializer for detail view."""
    school_class = SchoolClassSerializer(read_only=True)

    class Meta:
        model  = Student
        fields = "__all__"


class NoticeListSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Notice
        fields = [
            "id", "title", "title_bn", "description", "description_bn",
            "category", "pdf_file", "thumbnail", "slug",
            "is_important", "view_count", "published_at",
        ]


class NoticeDetailSerializer(serializers.ModelSerializer):
    published_by = TeacherSerializer(read_only=True)

    class Meta:
        model  = Notice
        fields = "__all__"


class SubjectSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Subject
        fields = ["id", "name", "name_bn", "code", "full_marks", "pass_marks"]


class ResultSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(source="subject.name", read_only=True)
    subject_code = serializers.CharField(source="subject.code", read_only=True)

    class Meta:
        model  = Result
        fields = ["id", "subject", "subject_name", "subject_code",
                  "marks", "grade", "gpa", "is_absent"]


class StudentResultSerializer(serializers.ModelSerializer):
    """Returns a student with all their results for one exam."""
    results = ResultSerializer(many=True, read_only=True)

    class Meta:
        model  = Student
        fields = ["id", "full_name", "full_name_bn", "roll_number", "photo", "results"]


class AttendanceSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source="student.full_name", read_only=True)
    student_roll = serializers.IntegerField(source="student.roll_number", read_only=True)

    class Meta:
        model  = Attendance
        fields = ["id", "student", "student_name", "student_roll", "date", "status", "note"]


class BulkAttendanceSerializer(serializers.Serializer):
    """For bulk attendance marking by a teacher."""
    date    = serializers.DateField()
    records = serializers.ListField(
        child=serializers.DictField(
            child=serializers.CharField()
        )
    )


class GalleryPhotoSerializer(serializers.ModelSerializer):
    class Meta:
        model  = GalleryPhoto
        fields = ["id", "image", "caption", "order"]


class GalleryEventSerializer(serializers.ModelSerializer):
    photos = GalleryPhotoSerializer(many=True, read_only=True)

    class Meta:
        model  = GalleryEvent
        fields = ["id", "title", "title_bn", "description",
                  "event_date", "slug", "photos"]
