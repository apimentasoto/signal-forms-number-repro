import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-root',
  imports: [FormField, JsonPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2>signal forms — number input write-back</h2>
    <p>Type character-by-character (do not paste):</p>
    <ul>
      <li><code>type=number</code>: type <code>-</code> <code>0</code> <code>.</code> <code>5</code> → expected <code>-0.5</code></li>
      <li><code>type=number</code>: type <code>1 . 0 0 0 0 5</code>, Backspace, then <code>4</code> → expected <code>1.00004</code></li>
      <li><code>type=text</code>: type <code>-</code> <code>0</code> <code>.</code> <code>5</code> → expected <code>-0.5</code></li>
    </ul>

    <label>numero (type=number): <input type="number" step="0.01" [formField]="f.numero"></label>
    <br>
    <label>numeroTesto (type=text): <input type="text" inputmode="decimal" [formField]="f.numeroTesto"></label>

    <pre>{{ model() | json }}</pre>
  `,
})
export class App {
  model = signal<{ numero: number | null; numeroTesto: number | null }>({
    numero: null,
    numeroTesto: null,
  });
  f = form(this.model);
}
