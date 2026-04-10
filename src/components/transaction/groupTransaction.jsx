import dayjs from "dayjs";
import isoWeek from "dayjs/plugin/isoWeek";
import isToday from "dayjs/plugin/isToday";
import isYesterday from "dayjs/plugin/isYesterday";
import {logger} from "../../logger/logger";

dayjs.extend(isoWeek);
dayjs.extend(isToday);
dayjs.extend(isYesterday);


export function groupTransaction(transactions = []) {
    const now = dayjs();

    const startOfWeek = now.startOf("week");
    const startOfLastWeek = now.subtract(1, "week").startOf("week");

    const startOfMonth = now.startOf("month");
    const startOfLastMonth = now.subtract(1, "month").startOf("month");

    const groups = {
        today: [],
        yesterday: [],
        thisWeek: [],
        lastWeek: [],
        thisMonth: [],
        lastMonth: [],
        earlier: []
    };

    try {
        if (!Array.isArray(transactions)) {
            throw new Error("transactions is not array");
        }

        transactions.forEach(tx => {
            try {
                if (!tx || !tx.updatedAt) {
                    throw new Error("Transaction missing updatedAt");
                }

                const date = dayjs(tx.updatedAt);

                if (!date.isValid()) {
                    throw new Error("Invalid date: " + tx.updatedAt);
                }

                if (date.isToday()) {
                    groups.today.push(tx);
                } else if (date.isYesterday()) {
                    groups.yesterday.push(tx);
                } else if (date.isAfter(startOfWeek)) {
                    groups.thisWeek.push(tx);
                } else if (date.isAfter(startOfLastWeek)) {
                    groups.lastWeek.push(tx);
                } else if (date.isAfter(startOfMonth)) {
                    groups.thisMonth.push(tx);
                } else if (date.isAfter(startOfLastMonth)) {
                    groups.lastMonth.push(tx);
                } else {
                    groups.earlier.push(tx);
                }

            } catch (txError) {
                logger.error("Transaction grouping failed", {
                    transaction: tx,
                    error: txError.message
                });
            }
        });

    } catch (error) {
        logger.error("groupTransaction fatal error", {
            error: error.message,
            transactions
        });
    }

    return groups.sort((a, b) => new Date(b.date) - new Date(a.date));
}
