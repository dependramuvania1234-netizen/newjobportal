from django.contrib import admin
from ideas.models import StartupIdea, Vote


class VoteInline(admin.TabularInline):
    model = Vote
    extra = 0
    readonly_fields = ['voter', 'vote', 'created_at']
    can_delete = False


class StartupIdeaAdmin(admin.ModelAdmin):
    model = StartupIdea
    list_display = ['title', 'get_creator_name', 'category', 'views_count', 'get_votes_count', 'is_public', 'created_at']
    list_filter = ['category', 'is_public', 'created_at']
    search_fields = ['title', 'description', 'creator__username']
    readonly_fields = ['views_count', 'created_at', 'updated_at']
    fieldsets = (
        ('Idea Details', {'fields': ('creator', 'title', 'description')}),
        ('Problem & Solution', {'fields': ('problem_statement', 'solution')}),
        ('Market Info', {'fields': ('category', 'target_market', 'market_size')}),
        ('Visibility', {'fields': ('is_public',)}),
        ('Stats', {'fields': ('views_count',)}),
        ('Timestamps', {'fields': ('created_at', 'updated_at')}),
    )
    inlines = [VoteInline]
    ordering = ['-created_at']
    
    def get_creator_name(self, obj):
        return obj.creator.username
    get_creator_name.short_description = 'Creator'
    
    def get_votes_count(self, obj):
        upvotes = obj.votes.filter(vote=1).count()
        downvotes = obj.votes.filter(vote=-1).count()
        return f"+{upvotes} -{downvotes}"
    get_votes_count.short_description = 'Votes'


class VoteAdmin(admin.ModelAdmin):
    model = Vote
    list_display = ['get_voter_name', 'get_idea_title', 'get_vote_display', 'created_at']
    list_filter = ['vote', 'created_at']
    search_fields = ['voter__username', 'idea__title']
    readonly_fields = ['created_at']
    fieldsets = (
        ('Vote Details', {'fields': ('idea', 'voter', 'vote')}),
        ('Timestamp', {'fields': ('created_at',)}),
    )
    ordering = ['-created_at']
    
    def get_voter_name(self, obj):
        return obj.voter.username
    get_voter_name.short_description = 'Voter'
    
    def get_idea_title(self, obj):
        return obj.idea.title
    get_idea_title.short_description = 'Idea'
    
    def get_vote_display(self, obj):
        return '👍 Upvote' if obj.vote == 1 else '👎 Downvote'
    get_vote_display.short_description = 'Vote Type'


admin.site.register(StartupIdea, StartupIdeaAdmin)
admin.site.register(Vote, VoteAdmin)
