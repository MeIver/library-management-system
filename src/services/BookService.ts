import { Book } from '../models/Book';
import { Member } from '../models/Member';

export class BookService {
    private books: Book[] = [];
    private members: Member[] = [];
    
    // 长方法示例
    async borrowBook(bookId: number, memberId: number): Promise<boolean> {
        if (!bookId || bookId <= 0) throw new Error('图书ID无效');
        if (!memberId || memberId <= 0) throw new Error('会员ID无效');
        
        const book = this.books.find(b => b.id === bookId);
        if (!book) throw new Error('图书不存在');
        
        const member = this.members.find(m => m.id === memberId);
        if (!member) throw new Error('会员不存在');
        
        if (book.isBorrowed) throw new Error('图书已借出');
        if (member.borrowedBooks.length >= 5) throw new Error('借书数量已达上限');
        
        book.isBorrowed = true;
        book.borrowedBy = memberId;
        book.borrowDate = new Date();
        
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + 30);
        book.dueDate = dueDate;
        
        member.borrowedBooks.push(bookId);
        
        // 发送通知
        this.sendBorrowNotification(member, book);
        
        return true;
    }
    
    // 重复的验证逻辑
    validateBookData(data: any): string[] {
        const errors: string[] = [];
        if (!data.title) errors.push('书名不能为空');
        if (!data.author) errors.push('作者不能为空');
        if (!data.isbn) errors.push('ISBN不能为空');
        if (data.title && data.title.length > 100) errors.push('书名过长');
        return errors;
    }
    
    // 不应该在BookService中
    sendBorrowNotification(member: Member, book: Book): void {
        console.log(`发送借书通知: ${member.name} 借阅了 ${book.title}`);
    }
}