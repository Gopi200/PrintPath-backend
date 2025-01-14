export interface FooData {
    id: string;
    description: string;
}

export interface NotificationData {
    name: string;
    link: string | null;
    description: string;
    sentAt: number;
    read: boolean;
    archived: boolean;
}

export interface NotificationsData {
    notificationAmount: number;
    notificationData: Array<NotificationData>
}

export interface FaqQuestionData {
    name: string;
    answer: string;
    topic: string;
}