/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const stream = require('stream');
const _ = require('lodash');
const fs = require('fs-extra');
const path = require('path');

let localeMap = {};

let fileNames = fs.readdirSync(path.join(__dirname, '../index/json'));

fileNames.forEach((fileName) => {

	let content = require(path.join(__dirname, '../index/json', fileName));
	localeMap[content.localeCode] = formatJson(content);
});

function formatJson(localeJson) {
	let resultJson = {};
	(function (localeJson, keyPart, resultJson) {
		var args = arguments;
		_.each(localeJson, (value, key) => {
			var newKeyPart = keyPart ? (keyPart + '.' + key) : key;
			if (!_.isObject(value)) {
				resultJson['#' + newKeyPart + '#'] = value;
			} else {
				args.callee(value, newKeyPart, resultJson);
			}
		});
	})(localeJson, '', resultJson)

	return resultJson;
}

module.exports = async (ctx, next) => {

	let locale = ctx.cookies.get('locale');

	// console.log(locale, ctx.headers["accept-language"]);

	if (!locale) {
		let cn = (ctx.headers["accept-language"] || "").indexOf("zh");
		if (cn != -1) {
			ctx.cookies.set("locale", "cn", {
		httpOnly: false
	});
		} else {
			ctx.cookies.set("locale", "en", {
				httpOnly: false
			});
		}
	} else {
		ctx.cookies.set("locale", locale, {
			httpOnly: false
		});
	}

	await next();

	if (!!ctx.body) {
		var lan = ctx.paramsObj && ctx.paramsObj.__locale || ctx.cookies.get('locale') || 'cn';
		var content = '';
		var contentType = '';
		if (_.isString(ctx.body)) {
			content = ctx.body;
			contentType = 'string';
		} else if (_.isObject(ctx.body) && !(ctx.body instanceof stream)) {
			content = JSON.stringify(ctx.body);
			contentType = 'object';
		} else {
			return;
		}
		let matchList = content.match(/#[a-zA-Z0-9\._]+#/g);
		_.each(matchList, (matchStr) => {
			let str = localeMap[lan][matchStr]
			if (str) {
				content = content.replace(matchStr, str);
			}
		});
		if (contentType == 'object') {
			ctx.body = JSON.parse(content);
		} else {
			ctx.body = content;
		}
	}
};