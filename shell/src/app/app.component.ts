import { ChangeDetectorRef, Component, ComponentFactoryResolver, ViewChild, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { ExposedServiceService } from 'mfe1/ExposedServiceService';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { PopupComponent } from 'mfe1/PopupComponent';
// import { Subject } from 'rxjs';
// import { CounterModule } from 'mfe1/CounterModule';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  constructor(private router: Router, private service: ExposedServiceService,
    public dialog: MatDialog) {
  }
  @ViewChild('appContainer', { read: ViewContainerRef, static: true }) appContainer!: ViewContainerRef;
  @ViewChild('appContainer2', { read: ViewContainerRef, static: true }) appContainer2!: ViewContainerRef;
  @ViewChild('counterContainer', { read: ViewContainerRef, static: true }) counterContainer!: ViewContainerRef;
  title = 'shell';
  animal: string = 'dog';
  name: string = 'computer';
  count: number = 0;
  goTo(url: any) {
    this.router.navigate(['./apps', url]);
  }

  messageMfe1: string = '';
  mfe1Component = null;
  mfe2Component: any;

  async ngOnInit() {
    // this.router.navigate([{ outlets: { mfe1: ['mfe1'], mfe2: ['mfe2'] } }]);
    try {
      const mfe2AppComponent = (await import('mfe2/AppComponent')).AppComponent;
      console.log(mfe2AppComponent);
      const mfe1AppComponent = (await import('mfe1/AppComponent')).AppComponent;
      const mfe1CounterComponent = (await import('mfe1/CounterComponent')).CounterComponent;
      
      const componentRef1 = this.counterContainer.createComponent(mfe1CounterComponent);
      const componentRef3 = this.appContainer.createComponent(mfe1AppComponent);

      const componentRef2 = this.appContainer2.createComponent(mfe2AppComponent);
    } catch (error) {
      console.error('Error loading MFE components:', error);
    }
  }

  openDialog(): void {
    const dialogRef = this.dialog.open(PopupComponent, {
      data: {
        name: 'string from shell',
        yes: (data: any) => {
          console.log('i am inside shell yes: ', 'selected data is :', data);
          dialogRef.close();
        },
        no: () => {
          console.log('i am inside shell no');
          dialogRef.close();
        }
      },
    });

  }

  event2() {
    this.service.subject2.next({ name: 'tomar' });
  }
  counter() {
    this.count = this.count + 1;
    this.service.count.next(this.count);
  }
  minus() {
    this.count = this.count - 1;
    this.service.count.next(this.count);
  }
}
