import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ScheaduleFormComponent } from './components/scheadule-form/scheadule-form.component';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { AboutDpvatComponent } from './components/about-dpvat/about-dpvat.component';
import { MonitoringComponent } from './components/monitoring/monitoring.component';

import { DaysFormComponent } from './components/days-form/days-form.component';
import { PaymentFormComponent } from './components/payment-form/payment-form.component';
import { AuthGuard } from './services/auth-guard.service';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';
import { PoliceAreaComponent } from './components/police-area/police-area.component';
import { AddressFormComponent } from './components/address-form/address-form.component';
import { AdminAppointmentsComponent } from './components/admin-appointments/admin-appointments.component';
import { SidebarPoliceAreaComponent } from './components/sidebar-police-area/sidebar-police-area.component';
import { TimelineAdminComponent } from './components/timeline-admin/timeline-admin.component';
import { ProfilePoliceComponent } from './components/profile-police/profile-police.component';
import { RecoveryPasswordComponent } from './components/recovery-password/recovery-password.component';
import { ConfirmAppointmentComponent } from './components/confirm-appointment/confirm-appointment.component';
import { TodayAppointmentsComponent } from './components/today-appointments/today-appointments.component';
import { ContactsComponent } from './components/contacts/contacts.component';
import { CanceledAppointmentsComponent } from './components/canceled-appointments/canceled-appointments.component';
import { MissingAppointmentsComponent } from './components/missing-appointments/missing-appointments.component';

const routes: Routes = [
  {path: '', component: HomeComponent},
  // {path: 'home', component: HomeComponent},
  {path: 'agendar', component: ScheaduleFormComponent},
  {path: 'admin/login', component: LoginComponent},
  {path: 'acompanhar', component: MonitoringComponent},
  // {path: 'address-form', component: AddressFormComponent},
  // {path:'days-form', component:DaysFormComponent},
  {path: 'sobre-dpvat', component: AboutDpvatComponent},
  // {path:'payment-form',component:PaymentFormComponent},
  {path:'admin/redefinir-senha/:token',component:ResetPasswordComponent},
  {path: 'admin/dashboard', component: PoliceAreaComponent, canActivate: [AuthGuard]},
  {path:'admin/agendamentos/solicitacoes',component:AdminAppointmentsComponent, canActivate: [AuthGuard]},
  {path: 'sidebar-police-area', component: SidebarPoliceAreaComponent},
  {path: 'admin/cadastrar-datas', component: TimelineAdminComponent, canActivate: [AuthGuard]},
  {path:'admin/perfil', component:ProfilePoliceComponent, canActivate: [AuthGuard]},
  {path: 'admin/recuperar-senha', component: RecoveryPasswordComponent},
  {path: 'confirmar-agendamento/:token', component: ConfirmAppointmentComponent},
  {path: 'admin/agendamentos/hoje', component: TodayAppointmentsComponent, canActivate: [AuthGuard]},
  {path: 'contatos', component: ContactsComponent},
  {path: 'admin/agendamentos/cancelados', component: CanceledAppointmentsComponent, canActivate: [AuthGuard]},
  {path: 'admin/agendamentos/ausentes', component: MissingAppointmentsComponent, canActivate: [AuthGuard]},
  {path: '**', redirectTo: ''}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
