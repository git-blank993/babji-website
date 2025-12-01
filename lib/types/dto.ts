export interface UpdateSectionDTO {
    pageName: string;
    sectionKey: string;
    content: Record<string, unknown> | string; // Can be a string or object
}

export interface CreateUserDTO {
    username: string;
    password: string;
    secretKey: string; // Simple protection for demo
}