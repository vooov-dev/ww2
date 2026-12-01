import gulp from 'gulp'
const { src, dest } = gulp;

export default function fonts() {
	return src(['./src/assets/fonts/**/*', '!./src/assets/fonts/**/*.zip'], {
		encoding: false,
	}).pipe(dest('./app/assets/fonts/'));
}
