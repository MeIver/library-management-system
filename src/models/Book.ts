export class Book {
    id: number = 0;
    title: string = '';
    author: string = '';
    isbn: string = '';
    isBorrowed: boolean = false;
    borrowedBy?: number;
    borrowDate?: Date;
    dueDate?: Date;
    
    // 业务逻辑不应在模型中
    isOverdue(): boolean {
        return this.dueDate ? this.dueDate < new Date() : false;
    }
    
    // 验证逻辑不应在模型中
    validate(): string[] {
        const errors: string[] = [];
        if (!this.title) errors.push('书名不能为空');
        if (!this.author) errors.push('作者不能为空');
        if (!this.isbn) errors.push('ISBN不能为空');
        return errors;
    }
    
    // 格式化逻辑不应在模型中
    toJSON(): any {
        return {
            id: this.id,
            title: this.title,
            author: this.author,
            isBorrowed: this.isBorrowed
        };
    }
}