odoo.define('website_github_snippet.github_snippet', function (require) {
    'use strict';

    var publicWidget = require('web.public.widget');

    publicWidget.registry.GitHubRepoSnippet = publicWidget.Widget.extend({
        selector: '.s_github_repo',

        start: function () {
            this.$el.removeClass('oe_snippet');
            this._renderGitHubData();
            return this._super.apply(this, arguments);
        },

        _renderGitHubData: function () {
            var self = this;
            var user = this.$el.attr('data-user');
            var repo = this.$el.attr('data-repo');
            var token = this.$el.attr('data-token');

            if (!user || !repo) return;

            var headers = { 'Accept': 'application/vnd.github.v3+json' };
            if (token && token.length > 5) {
                headers['Authorization'] = 'token ' + token;
            }

            // 1. Fetch Repo Info
            fetch(`https://api.github.com/repos/${user}/${repo}`, { headers: headers })
                .then(response => response.json())
                .then(data => {
                    if (data.name) {
                        self.$('.gh-user-name').text(user);
                        self.$('.gh-repo-name').text(repo);
                        self.$('.github-desc').text(data.description || 'No description provided.');
                        self.$('.stars .gh-stat-count').text(data.stargazers_count);
                        self.$('.forks .gh-stat-count').text(data.forks_count);
                        self.$('.watchers .gh-stat-count').text(data.subscribers_count);
                        self.$('.github-link').attr('href', data.html_url);
                        
                        // 2. Fetch Files
                        return fetch(`https://api.github.com/repos/${user}/${repo}/contents`, { headers: headers });
                    }
                })
                .then(response => response.json())
                .then(files => {
                    if (Array.isArray(files)) {
                        var $table = self.$('.gh-file-table');
                        $table.empty();
                        
                        // Sort: dirs first, then files
                        files.sort((a, b) => (b.type === 'dir' ? 1 : -1) - (a.type === 'dir' ? 1 : -1));
                        
                        // Show first 10 items
                        files.slice(0, 10).forEach(file => {
                            var icon = file.type === 'dir' ? 'fa-folder text-primary' : 'fa-file-text-o';
                            var $item = $(`
                                <div class="gh-file-item">
                                    <i class="fa ${icon} gh-file-icon"/>
                                    <span class="gh-file-name">${file.name}</span>
                                    <span class="gh-file-msg">Initial commit</span>
                                </div>
                            `);
                            $table.append($item);
                        });
                        
                        // 3. Fetch latest commit for the bar (optional but nice)
                        return fetch(`https://api.github.com/repos/${user}/${repo}/commits?per_page=1`, { headers: headers });
                    }
                })
                .then(response => response.json())
                .then(commits => {
                    if (Array.isArray(commits) && commits.length > 0) {
                        self.$('.gh-commit-msg').text(commits[0].commit.message);
                    }
                })
                .catch(err => {
                    console.error("GITHUB EMBED ERROR:", err);
                    self.$('.gh-commit-msg').text("Error loading data. Check console.");
                });
        },
    });
});