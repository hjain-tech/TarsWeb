/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */
 
/* jshint indent: 1 */

module.exports = function(sequelize, DataTypes) {
	return sequelize.define('t_application', {
		f_id: {
			type: DataTypes.INTEGER(11),
			allowNull: false,
			autoIncrement: true,
			primaryKey: true
		},
		f_name: {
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
		tableName: 't_application',
		timestamps: false
	});
};
