const voteService = require("../service/vote-service");

class VoteController {
    async countAll(_, res) {
        try {
            const votes = await voteService.countAll();
            return res.json(votes);

        } catch (error) {
            res.status(500).json({ message: 'Erro desconhecido! Entre em contato com o Administrador! '});
        }
    }

    async add(req, res) { 
        try {           
            const option = req.body.option;
            const ip_address = voteService.getIpAddressUser(req);
            const remaining = voteService.hasVoteTwoHoursBefore(ip_address);
            
            console.log(remaining);
            
            if (remaining > 0) {
                return res.status(403).json({
                    message: 'Você já votou! Aguarde 2 horas para votar novamente.',
                    remainingTime: remaining
                });
            }

            const vote = await voteService.create(option, ip_address);
            return res.json(vote);

        } catch (error) {
            res.status(500).json({ message: 'Erro desconhecido! Entre em contato com o Administrador!' });
        }
    }

    async findByAddress(req, res) {
        try {           
            const ip_address = voteService.getIpAddressUser(req);
            const vote = await voteService.findByAddress(ip_address);
            return res.json(vote);

        } catch (error) {
            res.status(500).json({ message: 'Erro desconhecido! Entre em contato com o Administrador!' });
        }
    }

    async findPercentage(_, res) {
        try {           
            const percentage = await voteService.findPercentage();
            return res.json(percentage);

        } catch (error) {
            res.status(500).json({ message: 'Erro desconhecido! Entre em contato com o Administrador!' });
        }
    }
}

module.exports = new VoteController();