const voteModel = require('../model/repository/vote');

class VoteService {
    async countAll() {
        return voteModel.count();
    }

    async create(option, ip_address) {
        return await voteModel.create({
            option, ip_address
        });
    }

    async hasVoteTwoHoursBefore(ip_address) {
        const lastVote = await this.findByAddress(ip_address);

        if (lastVote) {
            const TWO_HOURS = 2 * 60 * 60 * 1000;
            const lastVoteTime = new Date(lastVote.createdAt).getTime();
            const now = Date.now();

            const diff = now - lastVoteTime;

            if (diff < TWO_HOURS) {
                return TWO_HOURS - diff;
            }
        }
        return 0;
    }

    async findByAddress(ip_address) {
        return await voteModel.findOne({ 
            where: { ip_address },
            order: [
                ['createdAt', 'DESC']
            ]
        });
    }

    async findPercentage() {
        const votes = await voteModel.findAll({
            attributes: ['option'],
            raw: true,
        });
        
        const result = votes.reduce(
            (acc, vote) => {            
                if (vote.option === '1') acc.first++;
                if (vote.option === '2') acc.second++;
                return acc;
            },
            { first: 0, second: 0 }
        );

        // Calcula a % de voto em cada opção
        const total = result.first + result.second;
        return {
            first: this.calcPercentageByVote(result.first, total),
            second: this.calcPercentageByVote(result.second, total),
        };
    }

    calcPercentageByVote(vote, total) {
        if (!total) return 0;

        return Number(((vote * 100) / total).toFixed(2));
    }

    getIpAddressUser(req) {
        return req.headers['x-forwarded-for'] 
            || req.socket.remoteAddress;
    }
}

module.exports = new VoteService();