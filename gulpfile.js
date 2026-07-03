const gulp = require('gulp');
const plumber = require('gulp-plumber');
const sass = require('gulp-sass')(require('sass'));
const ejs = require('gulp-ejs');
const rename = require('gulp-rename');
const sharp = require('sharp');
const { Transform } = require('stream');

const paths = {
  scss: {
    src: 'src/scss/style.scss',
    dest: 'public/css',
  },
  ejs: {
    src: 'src/*.ejs',
    dest: 'public',
  },
  img: {
    raster: 'src/img/**/*.{jpg,jpeg,png}',
    svg: 'src/img/**/*.svg',
    dest: 'public/img',
  },
  js: {
    src: 'src/js/**/*.js',
    dest: 'public/js',
  },
};

function styles() {
  return gulp
    .src(paths.scss.src, { sourcemaps: true })
    .pipe(plumber())
    .pipe(sass({ outputStyle: 'expanded' }).on('error', sass.logError))
    .pipe(gulp.dest(paths.scss.dest, { sourcemaps: '.' }));
}

function html() {
  return gulp
    .src(paths.ejs.src)
    .pipe(plumber())
    .pipe(ejs())
    .pipe(rename({ extname: '.html' }))
    .pipe(gulp.dest(paths.ejs.dest));
}

function imagesRaster() {
  const transform = new Transform({
    objectMode: true,
    async transform(file, _encoding, callback) {
      if (file.isNull()) {
        callback(null, file);
        return;
      }

      try {
        const buffer = await sharp(file.contents).webp({ quality: 80 }).toBuffer();
        file.contents = buffer;
        file.path = file.path.replace(/\.(jpg|jpeg|png)$/i, '.webp');
        file.extname = '.webp';
        callback(null, file);
      } catch (error) {
        callback(error);
      }
    },
  });

  return gulp
    .src(paths.img.raster, { encoding: false })
    .pipe(plumber())
    .pipe(transform)
    .pipe(gulp.dest(paths.img.dest));
}

function imagesSvg() {
  return gulp
    .src(paths.img.svg, { encoding: false })
    .pipe(gulp.dest(paths.img.dest));
}

function scripts() {
  return gulp.src(paths.js.src).pipe(gulp.dest(paths.js.dest));
}

function watchFiles() {
  gulp.watch('src/scss/**/*.scss', styles);
  gulp.watch(['src/**/*.ejs', 'src/ejs/**/*.ejs'], html);
  gulp.watch('src/img/**/*.{jpg,jpeg,png}', imagesRaster);
  gulp.watch('src/img/**/*.svg', imagesSvg);
  gulp.watch(paths.js.src, scripts);
}

const build = gulp.parallel(styles, html, imagesRaster, imagesSvg, scripts);

exports.styles = styles;
exports.html = html;
exports.images = gulp.parallel(imagesRaster, imagesSvg);
exports.scripts = scripts;
exports.build = build;
exports.watch = watchFiles;
exports.default = gulp.series(build, watchFiles);
