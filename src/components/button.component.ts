import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [class]="computedClass"
      (click)="onClick.emit($event)"
      type="button">
      <ng-content></ng-content>
    </button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  @Input() variant: 'default' | 'gradient' | 'premium' | 'early' | 'outline' | 'ghost' | 'white' = 'default';
  @Input() size: 'default' | 'sm' | 'lg' | 'icon' = 'default';
  @Input() className: string = '';
  @Output() onClick = new EventEmitter<MouseEvent>();

  get computedClass(): string {
    const baseStyles = "inline-flex items-center justify-center rounded-xl font-bold transition-all duration-300 active:scale-95 disabled:pointer-events-none disabled:opacity-50 relative overflow-hidden";
  
    const variants = {
      default: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg hover:shadow-glow hover:-translate-y-1",
      gradient: "bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-[length:200%_auto] animate-gradient text-white shadow-lg hover:shadow-glow-lg border-0 hover:-translate-y-1",
      premium: "bg-[#6366f1] hover:bg-[#5558e6] text-white shadow-lg shadow-indigo-500/30 hover:-translate-y-1",
      early: "bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] text-white shadow-lg shadow-purple-500/30 hover:-translate-y-1",
      outline: "border-2 border-slate-200 bg-transparent hover:border-indigo-500 text-slate-700 dark:border-slate-700 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-white hover:bg-indigo-50 dark:hover:bg-indigo-900/20",
      ghost: "hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white",
      white: "bg-white text-indigo-600 hover:bg-gray-50 shadow-lg hover:shadow-xl hover:-translate-y-1"
    };
    
    const sizes = {
      default: "h-11 px-6 text-sm",
      sm: "h-9 rounded-lg px-4 text-xs",
      lg: "h-14 rounded-2xl px-8 text-lg",
      icon: "h-10 w-10 rounded-full",
    };

    return `${baseStyles} ${variants[this.variant]} ${sizes[this.size]} ${this.className}`;
  }
}
