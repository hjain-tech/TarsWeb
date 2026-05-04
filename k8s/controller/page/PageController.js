/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */
const captcha = require('svg-captcha')

const PageController = {}
const package = require("../../../package.json")

PageController.index = async (ctx) => {
	await ctx.redirect('/index.html');
};


PageController.version = async (ctx) => {
	ctx.body = package.version
};

PageController.captcha = async (ctx) => {
	const cap = captcha.createMathExpr({
        size: 4, // 验证码长度
        ignoreChars: '0o1i', // 验证码字符中排除 0o1i
        noise: 2, // 干扰线条的数量
        color: true, // 验证码的字符是否有颜色，默认没有，如果设定了背景，则默认有
        background: '#cc9966', // 验证码图片背景颜色
        mathMin: 1,
        mathMax: 9,
    })
    ctx.session.captcha = cap.text.toLocaleLowerCase()
	ctx.set('Content-Type', 'image/svg+xml')
    ctx.body = cap.data
}

module.exports = PageController;