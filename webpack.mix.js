let mix = require('laravel-mix');

mix.js('src/js/main.js', 'www/dist/js/component-boleto.js')
    .sass('src/sass/styles.scss', 'www/dist/css/component-boleto.css')
    .copy("src/index.html", "www")
    .copy('src/fonts', 'www/dist/fonts', false)
    .copy('src/images', 'www/dist/images', false)
    .sourceMaps(false, 'source-map')
    .disableNotifications();

