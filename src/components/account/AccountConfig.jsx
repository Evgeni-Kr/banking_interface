
export const ACCOUNT_CONFIG = {
    SAVINGS: {
        icon: "savings",
        tag: null,
        displayName: "Savings",
        backgroundColor:"linear-gradient(135deg, #22c55e 0%, #15803d 100%)"
    },
    CURRENT: {
        icon: "wallet",
        tag: null,
        displayName: "Current",
        backgroundColor:"linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)"
    },
    DEPOSIT: {
        icon: "default",
        tag: (
            <>
                <rect width="20" height="14" x="2" y="5" rx="2"/>
                <line x1="2" x2="22" y1="10" y2="10"/>
            </>
        ),
        displayName: "Deposit",
        backgroundColor:"linear-gradient(135deg, #7e22ce 0%, #a855f7 100%)"
    }
};
