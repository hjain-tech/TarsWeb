/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */
 
/* jshint indent: 1 */

module.exports = function(sequelize, DataTypes) {
	return sequelize.define('t_business_application_relation', {
		f_id: {
			type: DataTypes.INTEGER(11),
			allowNull: false,
			autoIncrement: true,
			primaryKey: true
		},
		f_business_name: {
			type: DataTypes.STRING(64),
			allowNull: false,
			defaultValue: ''
		},
		f_application_name: {
			type: DataTypes.STRING(64),
			allowNull: false,
			defaultValue: ''
		},
		f_create_person: {
			type: DataTypes.STRING(64),
			allowNull: false,
			defaultValue: ''
		},
		f_create_time: {
			type: DataTypes.DATE,
			allowNull: false,
			defaultValue: sequelize.literal('CURRENT_TIMESTAMP')
		},
		f_update_person: {
			type: DataTypes.STRING(64),
			allowNull: false,
			defaultValue: ''
		},
		f_update_time: {
			type: DataTypes.DATE,
			allowNull: false,
			defaultValue: sequelize.literal('CURRENT_TIMESTAMP')
		},
	}, {
		tableName: 't_business_application_relation',
		timestamps: false
	});
};
