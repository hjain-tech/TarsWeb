/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const captcha = require('svg-captcha')

const PageController = {}
const package = require("../../../package.json")
const WebConf = require("../../../config/webConf");

PageController.index = async (ctx) => {

    if (WebConf.isEnableK8s()) {
        await ctx.redirect('/k8s.html');
    } else {
        await ctx.redirect('/tars.html');
    }
};

PageController.title = async (ctx) => {

    ctx.body = {
        title: process.env.TARSNAME || "TARS"
    };
};

PageController.version = async (ctx) => {

    let version = package.version;
    if (WebConf.enable) {
        const AdminService = require('../../../app/service/admin/AdminService');

        version = {
            webVersion: package.version,
            frameworkVersion: await AdminService.getVersion()
        }
    }
    ctx.body = version
};

PageController.k8s_version = async (ctx) => {

    let version = package.version;
    ctx.body = version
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
    ctx.session.captcha = cap.text.toLocaleLowerCase();
    // console.log("ctx.session:" + JSON.stringify(ctx.session, null, 4));
    ctx.set('Content-Type', 'image/svg+xml')
    ctx.body = cap.data
}

PageController.market = async (ctx) => {
    ctx.body = WebConf.market;
}


module.exports = PageController;