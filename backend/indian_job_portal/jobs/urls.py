from django.urls import path, include
from rest_framework.routers import DefaultRouter
from jobs.views import JobViewSet, live_jobs # live_jobs import kiya

router = DefaultRouter()
router.register(r'jobs', JobViewSet, basename='job')

urlpatterns = [
    # Pehle Live Jobs ka path
    path('live-jobs/', live_jobs), 
    
    # Phir Baaki Jobs ka path
    path('', include(router.urls)),
]