from django.urls import path, include
from rest_framework.routers import DefaultRouter
from ideas.views import StartupIdeaViewSet, VoteViewSet

router = DefaultRouter()
router.register(r'ideas', StartupIdeaViewSet, basename='startup-idea')
router.register(r'votes', VoteViewSet, basename='vote')

urlpatterns = [
    path('', include(router.urls)),
]
