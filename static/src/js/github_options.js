odoo.define('website_github_snippet.github_options', function (require) {
    'use strict';

    var options = require('web_editor.snippets.options');
    var core = require('web.core');
    var Dialog = require('web.Dialog');
    var _t = core._t;

    options.registry.GitHubRepoOptions = options.Class.extend({
        /**
         * @override
         */
        start: function () {
            var self = this;
            console.log("GITHUB SNIPPET: Iniciando widget de opciones...");
            
            // Usamos delegación de eventos para capturar el click REAL
            // Esto evita que se abra al solo pasar el mouse (hover preview)
            this.$el.on('click', '.gh-config-btn', function (ev) {
                ev.preventDefault();
                ev.stopPropagation();
                self.openConfigDialog();
            });

            this.$el.on('click', '.gh-clear-btn', function (ev) {
                ev.preventDefault();
                ev.stopPropagation();
                self.clearConfig();
            });

            return this._super.apply(this, arguments);
        },

        /**
         * Abrimos el diálogo solo cuando sea necesario.
         */
        openConfigDialog: function () {
            if (this._dialogOpened) return;
            this._dialogOpened = true;

            var self = this;
            var currentUser = this.$target.attr('data-user') || '';
            var currentRepo = this.$target.attr('data-repo') || '';
            var currentToken = this.$target.attr('data-token') || '';

            var $content = $('<div/>').addClass('o_github_config_dialog p-3').append(`
                <div class="form-group mb-3">
                    <label class="control-label font-weight-bold">Usuario de GitHub</label>
                    <input type="text" id="gh_user" class="form-control" value="${currentUser}" placeholder="fpinopin"/>
                </div>
                <div class="form-group mb-3">
                    <label class="control-label font-weight-bold">Repositorio</label>
                    <input type="text" id="gh_repo" class="form-control" value="${currentRepo}" placeholder="odoo"/>
                </div>
                <div class="form-group mb-3">
                    <label class="control-label font-weight-bold">Personal Token (Opcional)</label>
                    <input type="password" id="gh_token" class="form-control" value="${currentToken}"/>
                    <small class="text-muted">Necesario para repositorios privados.</small>
                </div>
            `);

            var dialog = new Dialog(this, {
                title: _t("Configuración GitHub"),
                size: 'medium',
                $content: $content,
                buttons: [{
                    text: _t("Guardar"),
                    classes: 'btn-primary',
                    close: true,
                    click: function () {
                        self.$target.attr('data-user', $content.find('#gh_user').val().trim());
                        self.$target.attr('data-repo', $content.find('#gh_repo').val().trim());
                        self.$target.attr('data-token', $content.find('#gh_token').val().trim());
                        self._refreshSnippet();
                        self._dialogOpened = false;
                    },
                }, {
                    text: _t("Cerrar"),
                    close: true,
                    click: function() {
                        self._dialogOpened = false;
                    }
                }],
            });

            dialog.on('closed', this, function () {
                self._dialogOpened = false;
            });

            dialog.open();
        },

        clearConfig: function () {
            this.$target.attr('data-user', '');
            this.$target.attr('data-repo', '');
            this.$target.attr('data-token', '');
            this._refreshSnippet();
        },

        _refreshSnippet: function () {
            this.trigger_up('widgets_start_request', {
                $target: this.$target,
            });
        },
    });
});
