let mix = require('laravel-mix');

mix.js('src/js/main.js', 'www/dist/js/component-name.js')
    .sass('src/sass/styles.scss', 'www/dist/css/component-name.css')
    .copy("src/index.html", "www")
    .copy('src/fonts', 'www/dist/fonts', false)
    .copy('src/images', 'www/dist/images', false)
    .disableNotifications();

