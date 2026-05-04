/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const logger = require('../../../logger');
const util = require('../../../tools/util');
const MonitorStatService = require('../../service/monitor/MonitorStatService');
const MonitorPropertyService = require('../../service/monitor/MonitorPropertyService');

const MonitorController = {};

MonitorController.stat = async (ctx) => {
	//group_by_first: support more fields as the first comparison dimension
	let {thedate, predate, startshowtime, endshowtime, master_name, slave_name, interface_name, master_ip, slave_ip, group_by, group_by_first, k8s} = ctx.paramsObj;
	try {
		let list = await MonitorStatService.getData({
			thedate,
			predate,
			startshowtime,
			endshowtime,
			master_name,
			slave_name,
			interface_name,
			master_ip,
			slave_ip,
			group_by,
			group_by_first,
			k8s
		});
		list.sort((a, b)=>{
			return a.show_time > b.show_time ? 1 : -1
		});
		ctx.makeResObj(200, '', util.viewFilter(list, {
			show_date: '',
			show_time: '',
			master_name: '',
			slave_name: '',
			interface_name: '',
			master_ip: '',
			slave_ip: '',
			the_total_count: '',
			pre_total_count: '',
			total_count_wave: '',
			the_avg_time: '',
			pre_avg_time: '',
			the_fail_rate: '',
			pre_fail_rate: '',
			the_timeout_rate: '',
			pre_timeout_rate: '',
		}));
	} catch (e) {
		logger.error(e, ctx);
		ctx.makeResObj(500, e && e.message || e);
	}
};

MonitorController.property = async (ctx) => {
	//group_by_first: support more fields as the first comparison dimension
	let { thedate, predate, startshowtime, endshowtime, master_name, master_ip, property_name, policy, group_by, group_by_first, k8s} = ctx.paramsObj;
	try {
		let list = await MonitorPropertyService.getData({
			thedate,
			predate,
			startshowtime,
			endshowtime,
			master_name,
			master_ip,
			property_name,
			policy,
			group_by,
			group_by_first,
			k8s
		});
		list.sort((a, b)=>{
			return a.show_time > b.show_time ? 1 : -1
		});
		ctx.makeResObj(200, '', util.viewFilter(list, {
			show_date: '',
			show_time: '',
			master_name: '',
			master_ip: '',
			property_name: '',
			policy: '',
			the_value: '',
			pre_value: ''
		}));
	} catch (e) {
		logger.error(e, ctx);
		ctx.makeResObj(500, e && e.message || e);
	}
};

module.exports = MonitorController;
