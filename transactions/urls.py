from django.urls import path
from .views import (
    TransactionAPIView, UserSummaryAPIView, RankingAPIView
)


urlpatterns = [
    path("transaction/", TransactionAPIView.as_view()),
    path("summary/<int:user_id>/", UserSummaryAPIView.as_view()),
    path("ranking/", RankingAPIView.as_view()),
]