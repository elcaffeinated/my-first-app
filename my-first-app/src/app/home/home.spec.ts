import { TestBed } from '@angular/core/testing';
import { Home } from './home';

describe('Home', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Home] }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Home);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should update the message when a skill is selected', () => {
    const fixture = TestBed.createComponent(Home);
    fixture.componentInstance.onSkillSelected('Angular');
    expect(fixture.componentInstance.message).toBe('You selected: Angular');
  });
});
