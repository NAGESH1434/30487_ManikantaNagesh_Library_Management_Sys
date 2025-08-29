import { Component, OnInit } from '@angular/core';
import { MemberService, Member } from '../member.service';


@Component({
  selector: 'app-member-ae',
  templateUrl: './member-ae.component.html',
  styleUrls: ['./member-ae.component.css']
})
export class MemberAeComponent implements OnInit {
  members: Member[] = [];
  member: Partial<Member> = { name: '', email: '', phone: '' };
  editing = false;

  constructor(private memberService: MemberService) {}

  ngOnInit(): void {
    this.loadMembers();
  }

  loadMembers(): void {
    this.memberService.getMembers().subscribe((data: Member[]) => this.members = data);
  }

  saveMember(): void {
    if (this.editing && this.member.memberId) {
      this.memberService.updateMember(this.member as Member).subscribe(() => this.loadMembers());
    } else {
      this.memberService.addMember(this.member as Omit<Member, 'memberId'>).subscribe(() => this.loadMembers());
    }
    this.resetForm();
  }

  onSubmit(): void {
    this.saveMember();  
  }

  editMember(m: Member): void {
    this.member = { ...m };
    this.editing = true;
  }

  deleteMember(id?: number): void {
    if (id) {
      this.memberService.deleteMember(id).subscribe(() => this.loadMembers());
    }
  }

  resetForm(): void {
    this.member = { name: '', email: '', phone: '' };
    this.editing = false;
  }
}