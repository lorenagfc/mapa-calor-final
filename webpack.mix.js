let mix = require('laravel-mix');

mix.js('src/main.js', 'www/dist/js/chat-workflow.js')
    .sass('src/sass/styles.sass', 'www/dist/css/chat-workflow.css')
    .copy("src/index.html", "www")
    .copy('src/fonts', 'www/dist/fonts', false)
    .copy('src/images', 'www/dist/images', false)
    .disableNotifications();
