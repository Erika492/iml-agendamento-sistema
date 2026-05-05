'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">imlapp documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search"><input type="text" placeholder="Type to search"></div>` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                        <li class="link">
                            <a href="overview.html" data-type="chapter-link">
                                <span class="icon ion-ios-keypad"></span>Overview
                            </a>
                        </li>
                        <li class="link">
                            <a href="index.html" data-type="chapter-link">
                                <span class="icon ion-ios-paper"></span>README
                            </a>
                        </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>
                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/AppModule.html" data-type="entity-link" >AppModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-AppModule-ce598f8507de42777f44b5200f78ba1e22d3541c50497ebcc64b523ac7d027dbad057432c4e936463ef3aba2125d5fda4a312dc21790f3b2652615d19a467e6c"' : 'data-bs-target="#xs-components-links-module-AppModule-ce598f8507de42777f44b5200f78ba1e22d3541c50497ebcc64b523ac7d027dbad057432c4e936463ef3aba2125d5fda4a312dc21790f3b2652615d19a467e6c"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-AppModule-ce598f8507de42777f44b5200f78ba1e22d3541c50497ebcc64b523ac7d027dbad057432c4e936463ef3aba2125d5fda4a312dc21790f3b2652615d19a467e6c"' :
                                            'id="xs-components-links-module-AppModule-ce598f8507de42777f44b5200f78ba1e22d3541c50497ebcc64b523ac7d027dbad057432c4e936463ef3aba2125d5fda4a312dc21790f3b2652615d19a467e6c"' }>
                                            <li class="link">
                                                <a href="components/AboutDpvatComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AboutDpvatComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/AddressFormComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AddressFormComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/AdminAppointmentsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AdminAppointmentsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/AppComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ConfirmAppointmentComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ConfirmAppointmentComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/DaysFormComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DaysFormComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/FooterComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FooterComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/HeaderComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >HeaderComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/HomeComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >HomeComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/LoginComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >LoginComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/MonitoringComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MonitoringComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PaymentFormComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PaymentFormComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PoliceAreaComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PoliceAreaComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ProfilePoliceComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ProfilePoliceComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/RecoveryPasswordComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >RecoveryPasswordComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ResetPasswordComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ResetPasswordComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ScheaduleFormComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ScheaduleFormComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/SidebarPoliceAreaComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SidebarPoliceAreaComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/TimelineAdminComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TimelineAdminComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/TodayAppointmentsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TodayAppointmentsComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AppModule-ce598f8507de42777f44b5200f78ba1e22d3541c50497ebcc64b523ac7d027dbad057432c4e936463ef3aba2125d5fda4a312dc21790f3b2652615d19a467e6c"' : 'data-bs-target="#xs-injectables-links-module-AppModule-ce598f8507de42777f44b5200f78ba1e22d3541c50497ebcc64b523ac7d027dbad057432c4e936463ef3aba2125d5fda4a312dc21790f3b2652615d19a467e6c"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AppModule-ce598f8507de42777f44b5200f78ba1e22d3541c50497ebcc64b523ac7d027dbad057432c4e936463ef3aba2125d5fda4a312dc21790f3b2652615d19a467e6c"' :
                                        'id="xs-injectables-links-module-AppModule-ce598f8507de42777f44b5200f78ba1e22d3541c50497ebcc64b523ac7d027dbad057432c4e936463ef3aba2125d5fda4a312dc21790f3b2652615d19a467e6c"' }>
                                        <li class="link">
                                            <a href="injectables/AppointmentService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppointmentService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/AppRoutingModule.html" data-type="entity-link" >AppRoutingModule</a>
                            </li>
                </ul>
                </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#components-links"' :
                            'data-bs-target="#xs-components-links"' }>
                            <span class="icon ion-md-cog"></span>
                            <span>Components</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="components-links"' : 'id="xs-components-links"' }>
                            <li class="link">
                                <a href="components/RecoverPasswordComponent.html" data-type="entity-link" >RecoverPasswordComponent</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/AgendamentoService.html" data-type="entity-link" >AgendamentoService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AppointmentService.html" data-type="entity-link" >AppointmentService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AuthService.html" data-type="entity-link" >AuthService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CepService.html" data-type="entity-link" >CepService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CpfValidatorService.html" data-type="entity-link" >CpfValidatorService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/LoginService.html" data-type="entity-link" >LoginService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/PdfService.html" data-type="entity-link" >PdfService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/RedirectService.html" data-type="entity-link" >RedirectService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ScheduleService.html" data-type="entity-link" >ScheduleService</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interceptors-links"' :
                            'data-bs-target="#xs-interceptors-links"' }>
                            <span class="icon ion-ios-swap"></span>
                            <span>Interceptors</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="interceptors-links"' : 'id="xs-interceptors-links"' }>
                            <li class="link">
                                <a href="interceptors/AuthInterceptorInterceptor.html" data-type="entity-link" >AuthInterceptorInterceptor</a>
                            </li>
                            <li class="link">
                                <a href="interceptors/ErroInterceptor.html" data-type="entity-link" >ErroInterceptor</a>
                            </li>
                            <li class="link">
                                <a href="interceptors/RequisicaoInterceptor.html" data-type="entity-link" >RequisicaoInterceptor</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#guards-links"' :
                            'data-bs-target="#xs-guards-links"' }>
                            <span class="icon ion-ios-lock"></span>
                            <span>Guards</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="guards-links"' : 'id="xs-guards-links"' }>
                            <li class="link">
                                <a href="guards/AuthGuard.html" data-type="entity-link" >AuthGuard</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interfaces-links"' :
                            'data-bs-target="#xs-interfaces-links"' }>
                            <span class="icon ion-md-information-circle-outline"></span>
                            <span>Interfaces</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? ' id="interfaces-links"' : 'id="xs-interfaces-links"' }>
                            <li class="link">
                                <a href="interfaces/Agendamento.html" data-type="entity-link" >Agendamento</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/getAppointByCPF.html" data-type="entity-link" >getAppointByCPF</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/variables.html" data-type="entity-link">Variables</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <a data-type="chapter-link" href="routes.html"><span class="icon ion-ios-git-branch"></span>Routes</a>
                        </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});