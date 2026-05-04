/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

/* jshint indent: 1 */

module.exports = function (sequelize, DataTypes) {
	return sequelize.define('t_plugin', {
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
		f_name_en: {
			type: DataTypes.STRING(64),
			allowNull: false,
			defaultValue: ''
		},
		f_obj: {
			type: DataTypes.STRING(64),
			allowNull: false,
			defaultValue: '',
		},
		f_path: {
			type: DataTypes.STRING(64),
			allowNull: false,
			defaultValue: '',
		},
		f_type: {
			type: DataTypes.INTEGER(11),
			allowNull: false,
			defaultValue: 1,
		},
		f_extern: {
			type: DataTypes.INTEGER(11),
			allowNull: false,
			defaultValue: 0,
		},
		f_create_time: {
			type: DataTypes.DATE,
			allowNull: false,
			defaultValue: sequelize.literal('CURRENT_TIMESTAMP')
		},
		f_update_time: {
			type: DataTypes.DATE,
			allowNull: false,
			defaultValue: sequelize.literal('CURRENT_TIMESTAMP')
		},
	}, {
		tableName: 't_plugin',
		timestamps: false,
		indexes: [{
				unique: true,
				fields: ['f_obj', 'f_type']
			},
			{
				unique: true,
				fields: ['f_path']
			}
		]
	});
};