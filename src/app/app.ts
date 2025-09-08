import {Component, signal} from '@angular/core';
import {ButtonModule, IconModule, ThemeModule, UIShellModule} from 'carbon-components-angular';


@Component({
  selector: 'app-root',
  imports: [IconModule, ButtonModule, UIShellModule, ThemeModule],
  template: `
    <div cdsTheme="g10">
      <cds-header brand="ZI" name="TECHDEBT">
        <cds-hamburger [active]="active()" (selected)="active.set(!active())"></cds-hamburger>
        <cds-header-navigation>
          <cds-header-item>Catalog</cds-header-item>
          <cds-header-item>Docs</cds-header-item>
          <cds-header-item>
            <svg cdsIcon="fade" size="20"></svg>
          </cds-header-item>
        </cds-header-navigation>
        <cds-header-global>
          <cds-header-action description="action">
            <svg cdsIcon="fade" size="20"></svg>
          </cds-header-action>
          <cds-header-action description="action">
            <svg cdsIcon="fade" size="20"></svg>
          </cds-header-action>
        </cds-header-global>
      </cds-header>
      <cds-sidenav [expanded]="active()" style="margin-top: 3rem">
        <cds-sidenav-item>
          <svg cdsIcon="fade" size="16"></svg>
          Link
        </cds-sidenav-item>
        <cds-sidenav-item>
          <svg cdsIcon="fade" size="16"></svg>
          Link
        </cds-sidenav-item>
        <cds-sidenav-menu title="Category title">
          <svg cdsIcon="fade" size="16"></svg>
          <cds-sidenav-item>Link</cds-sidenav-item>
          <cds-sidenav-item>Link</cds-sidenav-item>
          <cds-sidenav-item>Link</cds-sidenav-item>
        </cds-sidenav-menu>
      </cds-sidenav>
      <div style="margin:48px;">
        <main style="padding: 1em;">
          <h1>Welcome to {{ title() }}!</h1>

          <!--    <cds-header></cds-header>-->
          <cds-button-set>
            <button cdsButton>A button</button>
            <button cdsButton="secondary">
              A secondars
              <!--        <svg class="cds&#45;&#45;btn__icon" cdsIcon="copy" size="16"></svg>-->
            </button>
          </cds-button-set>

          <div>
            <cds-icon-button type="button">
              <svg class="cds--btn__icon" cdsIcon="copy" size="16"></svg>
            </cds-icon-button>
          </div>

        </main>
      </div>
    </div>


    <!--    <div>-->
    <!--    <svg cdsIcon="accessibility" size="16" title="Hello!"></svg>-->
    <!--    </div>-->

  `,
  styles: [],
})
export class App {
  protected readonly title = signal('ibm-carbon');

  menuOpen = signal(false);
  active = signal(false);
}
