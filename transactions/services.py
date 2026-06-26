from django.db.models import Sum, Count, Avg
from .models import Transaction
from django.contrib.auth.models import User
from rest_framework.exceptions import NotFound



class RankingService:

    @staticmethod
    def calculate_rankings():

        users = (
            Transaction.objects
            .values("user__id", "user__username")
            .annotate(
                total_amount=Sum("amount"),
                total_transactions=Count("id")
            )
        )

        ranking = []

        for user in users:

            score = (
                float(user["total_amount"]) * 0.7
                +
                user["total_transactions"] * 30
            )

            ranking.append({
                "user_id": user["user__id"],
                "username": user["user__username"],
                "total_amount": user["total_amount"],
                "total_transactions": user["total_transactions"],
                "score": round(score, 2)
            })

        ranking.sort(
            key=lambda x: x["score"],
            reverse=True
        )

        for index, user in enumerate(ranking, start=1):
            user["rank"] = index

        return ranking
    
class TransactionService:

    @staticmethod
    def get_summary(user_id):


        if not User.objects.filter(id=user_id).exists():
            raise NotFound("User not found.")

        summary = (
            Transaction.objects
            .filter(user_id=user_id)
            .aggregate(
                total_transactions=Count("id"),
                total_amount=Sum("amount"),
                average_amount=Avg("amount")
            )
        )

        return {
            "user_id": user_id,
            "total_transactions": summary["total_transactions"],
            "total_amount": summary["total_amount"] or 0,
            "average_amount": summary["average_amount"] or 0,
        }