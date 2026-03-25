from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()


class StartupIdea(models.Model):
    """
    Startup idea model for sharing and crowdsourcing validation
    """
    CATEGORY_CHOICES = (
        ('fintech', 'FinTech'),
        ('edtech', 'EdTech'),
        ('healthtech', 'HealthTech'),
        ('ecommerce', 'E-Commerce'),
        ('saas', 'SaaS'),
        ('aiml', 'AI/ML'),
        ('other', 'Other'),
    )
    
    creator = models.ForeignKey(User, on_delete=models.CASCADE, related_name='startup_ideas')
    title = models.CharField(max_length=200)
    description = models.TextField()
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='other')
    target_market = models.CharField(max_length=255, blank=True, default='')
    problem_statement = models.TextField(blank=True, default='')
    solution = models.TextField(blank=True, default='')
    market_size = models.CharField(max_length=100, blank=True, null=True)
    is_public = models.BooleanField(default=True)
    views_count = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.title
    
    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['category']),
            models.Index(fields=['is_public']),
            models.Index(fields=['creator']),
        ]


class Vote(models.Model):
    """
    Vote model for startup ideas (upvote/downvote)
    """
    VOTE_CHOICES = (
        (1, 'Upvote'),
        (-1, 'Downvote'),
    )
    
    idea = models.ForeignKey(StartupIdea, on_delete=models.CASCADE, related_name='votes')
    voter = models.ForeignKey(User, on_delete=models.CASCADE, related_name='idea_votes')
    vote = models.SmallIntegerField(choices=VOTE_CHOICES)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.voter.username} - {self.get_vote_display()} on {self.idea.title}"
    
    class Meta:
        unique_together = ('idea', 'voter')
        verbose_name_plural = "Votes"
        indexes = [
            models.Index(fields=['idea']),
            models.Index(fields=['voter']),
        ]
