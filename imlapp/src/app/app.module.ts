import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { HomeComponent } from './components/home/home.component';
import { ScheaduleFormComponent } from './components/scheadule-form/scheadule-form.component';
import { LoginComponent } from './components/login/login.component';
import { MonitoringComponent } from './components/monitoring/monitoring.component';
import { DaysFormComponent } from './components/days-form/days-form.component';
import { AboutDpvatComponent } from './components/about-dpvat/about-dpvat.component';
import { FormsModule } from '@angular/forms';
import { PaymentFormComponent } from './components/payment-form/payment-form.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms'; 
import { JwtModule } from '@auth0/angular-jwt';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';
import { PoliceAreaComponent } from './components/police-area/police-area.component';
import { ToastrModule } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AddressFormComponent } from './components/address-form/address-form.component';
import { AdminAppointmentsComponent } from './components/admin-appointments/admin-appointments.component';
import { SidebarPoliceAreaComponent } from './components/sidebar-police-area/sidebar-police-area.component';
import { TimelineAdminComponent } from './components/timeline-admin/timeline-admin.component';
import { ProfilePoliceComponent } from './components/profile-police/profile-police.component';
import { RecoveryPasswordComponent } from './components/recovery-password/recovery-password.component';
import { AuthInterceptorInterceptor } from './interceptors/auth-interceptor.interceptor';
import { AppointmentService } from './services/appointment.service';
import { ConfirmAppointmentComponent } from './components/confirm-appointment/confirm-appointment.component';
import { TodayAppointmentsComponent } from './components/today-appointments/today-appointments.component';
import { ContactsComponent } from './components/contacts/contacts.component';
import { CanceledAppointmentsComponent } from './components/canceled-appointments/canceled-appointments.component';
import { MissingAppointmentsComponent } from './components/missing-appointments/missing-appointments.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    ScheaduleFormComponent,
    LoginComponent,
    MonitoringComponent,
    DaysFormComponent,
    AboutDpvatComponent,
    PaymentFormComponent,
    ResetPasswordComponent,
    PoliceAreaComponent,
    AddressFormComponent,
    AdminAppointmentsComponent,
    SidebarPoliceAreaComponent,
    TimelineAdminComponent,
    ProfilePoliceComponent,
    RecoveryPasswordComponent,
    ConfirmAppointmentComponent,
    TodayAppointmentsComponent,
    ContactsComponent,
    CanceledAppointmentsComponent,
    MissingAppointmentsComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    BrowserModule,
    BrowserAnimationsModule,
    ToastrModule.forRoot({
      timeOut: 1500,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
      maxOpened: 1,
    }),
    JwtModule.forRoot({
      config: {
        tokenGetter: () => localStorage.getItem('token'),
      },
    }),
  ],
  providers: [AppointmentService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptorInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
