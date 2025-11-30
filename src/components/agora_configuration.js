export const APP_ID = "dummy_app_id";
export const TOKEN = "dummy_token";
export const usertcClient = () => ({
    join: () => Promise.resolve("dummy_uid"),
    on: () => { },
    publish: () => { },
    subscribe: () => { },
    leave: () => { },
    removeAllListeners: () => { }
});
export const usertmClient = () => ({
    createChannel: () => Promise.resolve({
        join: () => { },
        on: () => { },
        leave: () => { },
        sendMessage: () => { },
        getMembers: () => Promise.resolve([])
    }),
    login: () => Promise.resolve(),
    logout: () => Promise.resolve(),
    addOrUpdateLocalUserAttributes: () => Promise.resolve(),
    getUserAttributesByKeys: () => Promise.resolve({ name: "dummy_user" })
});
