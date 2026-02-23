const { DataTypes } = require("sequelize");
const connection = require("../connection");

class Vote {
    constructor() {
        this.model = connection.sequelize.define('votes', {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
            },
            option: { 
                type: DataTypes.STRING,
                allowNull: false,
                validate: {
                    notEmpty: { msg: 'O campo OPÇÃO é obrigatório!' },
                    notNull: { msg: 'O campo OPÇÃO é obrigatório!' },
                }
            },
            ip_address: { 
                type: DataTypes.STRING,
                allowNull: false,
                validate: {
                    notEmpty: { msg: 'O campo IDENTIFICAÇÃO é obrigatório!' },
                    notNull: { msg: 'O campo IDENTIFICAÇÃO é obrigatório!' },
                }
            }
        }, {
            timestamps: true,
        });
    }
}

module.exports = new Vote().model;