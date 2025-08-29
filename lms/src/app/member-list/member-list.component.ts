import { Component, OnInit } from '@angular/core';
import { MemberService, Member } from '../member.service';


@Component({
  selector: 'app-member-list',
  templateUrl: './member-list.component.html',
  styleUrls: ['./member-list.component.css']
})

export class MemberListComponent implements OnInit {
  members: Member[] = [];

  constructor(private memberService: MemberService) {}

  ngOnInit(): void {
    this.loadMembers();
  }

  loadMembers(): void {
    this.memberService.getMembers().subscribe((data: Member[]) => {
      this.members = data;
    });
  }

  deleteMember(id: number): void {
    this.memberService.deleteMember(id).subscribe(() => this.loadMembers());
  }
}