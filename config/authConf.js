/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

/**
 * 权限配置
 */
module.exports = {

	/**
	 * 是否启用自定义权限模块
	 */
	enableAuth: true,
	
	/**
	 * isAdminUrl             是否是Adminurl
	 * TARS平台会提供的参数
	 * @param   {Array}    uid         权限对象列表，格式如 {"uid": "uid"}
	 */
	/**
	 * 接口需要返回的参数
	 * @param   {Number}    ret_code            返回码，200表示成功
	 * @param   {String}    err_msg             错误信息
	 */
	isAdminUrl: '/pages/server/api/auth/isAdmin',

	/**
	 * addAuthUrl             新增权限url
	 * TARS平台会提供的参数
	 * @param   {Array}    auth         权限对象列表，格式如 {"flag": "app-server", "role": "operator", "uid": "username"}
	 */
	/**
	 * 接口需要返回的参数
	 * @param   {Number}    ret_code            返回码，200表示成功
	 * @param   {String}    err_msg             错误信息
	 */
	addAuthUrl: '/pages/server/api/auth/addAuth',

	/**
	 * deleteAuthUrl             删除权限url，用于服务下线时候删除权限
	 * TARS平台会提供的参数
	 * @param   {String}    flag                权限单位，在tars中为“应用-服务”
	 */
	/**
	 * 接口需要返回的参数
	 * @param   {Number}    ret_code            返回码，200表示成功
	 * @param   {String}    err_msg             错误信息
	 */
	deleteAuthUrl: '/pages/server/api/auth/deleteAuth',

	/**
	 * updateAuthUrl             更新权限url
	 * TARS平台会提供的参数
	 * @param   {String}    flag                权限单位，在tars中为“应用-服务”
	 * @param   {String}    role                角色，在tars中为operator或developer
	 * @param   {String}    uid                 用户名
	 */
	/**
	 * 接口需要返回的参数
	 * @param   {Number}    ret_code            返回码，200表示成功
	 * @param   {String}    err_msg             错误信息
	 */
	updateAuthUrl: '/pages/server/api/auth/updateAuth',

	/**
	 * getAuthListByUidUrl             通过用户名获取权限列表url
	 * TARS平台会提供的参数
	 * @param   {String}    uid                 用户名
	 */
	/**
	 * 接口需要返回的参数
	 * @param   {Array}     data                服务列表，内容如下
	 *        @param   {String}    flag                权限单位，在tars中为“应用-服务”
	 *        @param   {String}    role                角色，在tars中为operator或developer
	 *        @param   {String}    uid                 用户名
	 * @param   {Number}    ret_code            返回码，200表示成功
	 * @param   {String}    err_msg             错误信息
	 */
	getAuthListByUidUrl: '/pages/server/api/auth/getAuthListByUid',

	/**
	 * getAuthListByFlagUrl             通过应用名+服务名获取用户列表url
	 * TARS平台会提供的参数
	 * @param   {String}    flag                 应用+服务名
	 */
	/**
	 * 接口需要返回的参数
	 * @param   {Array}     data                服务列表，内容如下
	 *        @param   {String}    flag                权限单位，在tars中为“应用-服务”
	 *        @param   {String}    role                角色，在tars中为operator或developer
	 *        @param   {String}    uid                 用户名
	 * @param   {Number}    ret_code            返回码，200表示成功
	 * @param   {String}    err_msg             错误信息
	 */
	getAuthListByFlagUrl: '/pages/server/api/auth/getAuthListByFlag',

	/**
	 * getAuthUrl             判断用户是否有相应角色的操作权限
	 * TARS平台会提供的参数
	 * @param   {String}    flag                权限单位，在tars中为“应用-服务”
	 * @param   {String}    role                角色，在tars中为operator或developer
	 * @param   {String}    uid                 用户名
	 */
	/**
	 * 接口需要返回的参数
	 * @param   {Object}     data                服务列表，内容如下
	 *        @param   {Boolean}    result              是否有操作权限
	 * @param   {Number}    ret_code            返回码，200表示成功
	 * @param   {String}    err_msg             错误信息
	 */
	getAuthUrl: '/pages/server/api/auth/getAuth'
};