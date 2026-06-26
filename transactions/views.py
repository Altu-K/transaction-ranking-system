from django.db import transaction, IntegrityError
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Transaction
from .serializers import TransactionSerializer
from django.db.models import Sum, Count, Avg
from .services import RankingService
from .services import TransactionService, RankingService



class TransactionAPIView(APIView):

    def post(self, request):

        # 1. Check for duplicate request_id
        request_id = request.data.get("request_id")

        if Transaction.objects.filter(request_id=request_id).exists():
            return Response(
                {
                    "message": "This transaction has already been processed."
                },
                status=status.HTTP_409_CONFLICT
            )

        # 2. Validate request
        serializer = TransactionSerializer(data=request.data)

        if not serializer.is_valid():
            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

        # 3. Save safely
        try:
            with transaction.atomic():
                transaction_obj = serializer.save()

            return Response(
                TransactionSerializer(transaction_obj).data,
                status=status.HTTP_201_CREATED
            )

        except IntegrityError:
            return Response(
                {
                    "message": "Duplicate transaction detected."
                },
                status=status.HTTP_409_CONFLICT
            )


class UserSummaryAPIView(APIView):

    def get(self, request, user_id):

        return Response(
            TransactionService.get_summary(user_id)
        )

class RankingAPIView(APIView):

    def get(self, request):

        rankings = RankingService.calculate_rankings()

        return Response(rankings)