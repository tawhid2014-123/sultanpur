"""
Django REST Framework Views
Sultanpur High School ERP API
"""

from rest_framework import viewsets, generics, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticatedOrReadOnly, IsAdminUser
from django_filters.rest_framework import DjangoFilterBackend

from .models import (
    Teacher, Student, Notice, Exam, Result,
    Attendance, GalleryEvent, SchoolClass
)
from .serializers import (
    TeacherSerializer,
    StudentListSerializer, StudentDetailSerializer,
    NoticeListSerializer, NoticeDetailSerializer,
    StudentResultSerializer, BulkAttendanceSerializer,
    AttendanceSerializer, GalleryEventSerializer,
    SchoolClassSerializer,
)


# ─── Teacher ViewSet ──────────────────────────────────────────────
class TeacherViewSet(viewsets.ReadOnlyModelViewSet):
    """
    GET /api/teachers/         → List all active teachers
    GET /api/teachers/{id}/    → Detail
    """
    queryset         = Teacher.objects.filter(is_active=True)
    serializer_class = TeacherSerializer
    filter_backends  = [filters.SearchFilter, filters.OrderingFilter]
    search_fields    = ["full_name", "full_name_bn", "subject"]
    ordering_fields  = ["order", "designation"]


# ─── Student ViewSet ──────────────────────────────────────────────
class StudentViewSet(viewsets.ReadOnlyModelViewSet):
    """
    GET /api/students/                  → List (with optional ?class=&gender= filter)
    GET /api/students/{id}/             → Detail
    GET /api/students/{id}/results/     → Student's results
    GET /api/students/{id}/attendance/  → Student's attendance
    """
    queryset         = Student.objects.filter(is_active=True).select_related("school_class")
    filter_backends  = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ["school_class", "gender"]
    search_fields    = ["full_name", "full_name_bn", "student_id", "roll_number"]
    ordering_fields  = ["roll_number", "full_name"]

    def get_serializer_class(self):
        if self.action == "retrieve":
            return StudentDetailSerializer
        return StudentListSerializer

    @action(detail=True, methods=["get"], url_path="results")
    def results(self, request, pk=None):
        student = self.get_object()
        exam_id = request.query_params.get("exam")
        results = student.results.select_related("subject")
        if exam_id:
            results = results.filter(exam_id=exam_id)
        serializer = StudentResultSerializer(student)
        return Response(serializer.data)

    @action(detail=True, methods=["get"], url_path="attendance")
    def attendance(self, request, pk=None):
        student = self.get_object()
        month = request.query_params.get("month")
        att = student.attendances.all()
        if month:  # e.g. ?month=2025-11
            att = att.filter(date__startswith=month)
        serializer = AttendanceSerializer(att, many=True)
        return Response(serializer.data)


# ─── Notice ViewSet ───────────────────────────────────────────────
class NoticeViewSet(viewsets.ReadOnlyModelViewSet):
    """
    GET /api/notices/               → All published notices
    GET /api/notices/{slug}/        → Notice detail (increments view count)
    GET /api/notices/?category=academic&important=true
    """
    queryset         = Notice.objects.filter(is_published=True).select_related("published_by")
    filter_backends  = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ["category", "is_important"]
    search_fields    = ["title", "title_bn", "description", "description_bn"]
    ordering_fields  = ["-published_at", "category"]
    lookup_field     = "slug"

    def get_serializer_class(self):
        if self.action == "retrieve":
            return NoticeDetailSerializer
        return NoticeListSerializer

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.increment_view()  # track views
        serializer = self.get_serializer(instance)
        return Response(serializer.data)


# ─── Result ViewSet ───────────────────────────────────────────────
class ExamResultViewSet(viewsets.ReadOnlyModelViewSet):
    """
    GET /api/results/?exam=1&class=2   → All results for an exam+class
    """
    serializer_class = StudentResultSerializer

    def get_queryset(self):
        exam_id  = self.request.query_params.get("exam")
        class_id = self.request.query_params.get("class")
        qs = Student.objects.filter(is_active=True).prefetch_related("results__subject")
        if exam_id:
            qs = qs.filter(results__exam_id=exam_id).distinct()
        if class_id:
            qs = qs.filter(school_class_id=class_id)
        return qs


# ─── Attendance ViewSet (Teacher only) ───────────────────────────
class AttendanceViewSet(viewsets.ViewSet):
    """
    POST /api/attendance/bulk/   → Mark attendance for a whole class (teacher only)
    GET  /api/attendance/?class=1&date=2025-11-01
    """
    permission_classes = [IsAuthenticatedOrReadOnly]

    def list(self, request):
        class_id = request.query_params.get("class")
        date     = request.query_params.get("date")
        qs = Attendance.objects.select_related("student").all()
        if class_id:
            qs = qs.filter(student__school_class_id=class_id)
        if date:
            qs = qs.filter(date=date)
        serializer = AttendanceSerializer(qs, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=["post"], url_path="bulk",
            permission_classes=[IsAuthenticatedOrReadOnly])
    def bulk_mark(self, request):
        serializer = BulkAttendanceSerializer(data=request.data)
        if serializer.is_valid():
            date    = serializer.validated_data["date"]
            records = serializer.validated_data["records"]
            created = 0
            for record in records:
                Attendance.objects.update_or_create(
                    student_id=record.get("student_id"),
                    date=date,
                    defaults={
                        "status":      record.get("status", "present"),
                        "recorded_by": request.user.teacher if hasattr(request.user, "teacher") else None,
                        "note":        record.get("note", ""),
                    },
                )
                created += 1
            return Response({"marked": created, "date": str(date)}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ─── Gallery ViewSet ─────────────────────────────────────────────
class GalleryViewSet(viewsets.ReadOnlyModelViewSet):
    """
    GET /api/gallery/          → All events with photos
    GET /api/gallery/{slug}/   → Single event detail
    """
    queryset         = GalleryEvent.objects.prefetch_related("photos").order_by("-event_date")
    serializer_class = GalleryEventSerializer
    lookup_field     = "slug"


# ─── School Classes ──────────────────────────────────────────────
class SchoolClassViewSet(viewsets.ReadOnlyModelViewSet):
    queryset         = SchoolClass.objects.all()
    serializer_class = SchoolClassSerializer


# ─── Global Search View ───────────────────────────────────────────
class GlobalSearchView(generics.GenericAPIView):
    """
    GET /api/search/?q=keyword
    Searches students, teachers, and notices simultaneously.
    """
    def get(self, request):
        q = request.query_params.get("q", "").strip()
        if len(q) < 2:
            return Response({"error": "Query too short (min 2 chars)"}, status=400)

        students = Student.objects.filter(
            is_active=True
        ).filter(
            models.Q(full_name__icontains=q) |
            models.Q(full_name_bn__icontains=q) |
            models.Q(student_id__icontains=q)
        )[:5]

        teachers = Teacher.objects.filter(
            is_active=True
        ).filter(
            models.Q(full_name__icontains=q) |
            models.Q(subject__icontains=q)
        )[:5]

        notices = Notice.objects.filter(
            is_published=True
        ).filter(
            models.Q(title__icontains=q) |
            models.Q(title_bn__icontains=q)
        )[:5]

        return Response({
            "students": StudentListSerializer(students, many=True).data,
            "teachers": TeacherSerializer(teachers, many=True).data,
            "notices":  NoticeListSerializer(notices, many=True).data,
        })


# Need to import models.Q for GlobalSearchView
from django.db import models
