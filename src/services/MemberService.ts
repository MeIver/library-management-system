import { Member } from '../models/Member';
import { Book } from '../models/Book';

export class MemberService {
    private members: Member[] = [];
    
    async registerMember(name: string, email: string): Promise<Member> {
        if (!name) throw new Error('姓名不能为空');
        if (!email) throw new Error('邮箱不能为空');
        
        if (name.length > 50) throw new Error('姓名过长');
        if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) throw new Error('邮箱格式错误');
        
        const member = new Member();
        member.id = this.members.length + 1;
        member.name = name;
        member.email = email;
        member.joinedDate = new Date();
        
        this.members.push(member);
        
        // 与BookService重复的验证模式
        if (member.name.length > 50) {
            throw new Error('姓名过长');
        }
        
        return member;
    }
    
    // 重复的验证方法
    validateMemberData(data: any): string[] {
        const errors: string[] = [];
        if (!data.name) errors.push('姓名不能为空');
        if (!data.email) errors.push('邮箱不能为空');
        if (data.name && data.name.length > 50) errors.push('姓名过长');
        return errors;
    }
    
    // 不应该在MemberService中
    sendWelcomeEmail(member: Member): void {
        console.log(`发送欢迎邮件给: ${member.email}`);
    }
}