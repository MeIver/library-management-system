export class Member {
    id: number = 0;
    name: string = '';
    email: string = '';
    joinedDate: Date = new Date();
    borrowedBooks: number[] = [];
    
    // 与Book中类似的验证方法
    validate(): string[] {
        const errors: string[] = [];
        if (!this.name) errors.push('姓名不能为空');
        if (!this.email) errors.push('邮箱不能为空');
        return errors;
    }
}