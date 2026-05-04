/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

module.exports = async (ctx, next) => {
	if (ctx && ctx.set) {
		ctx.set('Surrogate-Control', 'no-store');
		ctx.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
		ctx.set('Pragma', 'no-cache');
		ctx.set('Expires', '0');
	}
	await next();
};