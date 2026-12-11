import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { BreadcrumbComponent, BreadcrumbItem } from './breadcrumb.component';

const NIVELES_CONFIGURACION: BreadcrumbItem[] = [
  { label: 'Inicio', href: '/panel' },
  { label: 'Procesos presupuesto' },
  { label: 'Programación Multianual, Formulación y Aprobación Presupuestaria' },
  { label: 'Programación Multianual Presupuestaria - PMP' },
  { label: 'Configuración de Estructuras de la APM' },
  { label: 'Configuración' },
];

describe('BreadcrumbComponent', () => {
  let fixture: ComponentFixture<BreadcrumbComponent>;
  let component: BreadcrumbComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreadcrumbComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(BreadcrumbComponent);
    component = fixture.componentInstance;
  });

  it('conserva la casa y excluye Inicio de las migas cuando showHome no se configura', () => {
    component.items = NIVELES_CONFIGURACION;
    fixture.detectChanges();

    expect(component.showHome).toBeTrue();
    expect(component.desktopVisibleItemMaxWidth).toBeNull();
    expect(component.showVisibleItemTooltips).toBeTrue();
    expect(component.displayItems[0].label).toBe('Procesos presupuesto');
    expect(fixture.nativeElement.querySelector('a[aria-label="Inicio"]')).not.toBeNull();
  });

  it('con showHome falso incluye Inicio en el menú contraído y conserva módulo y procedimiento en escritorio', () => {
    component.items = NIVELES_CONFIGURACION;
    component.showHome = false;
    fixture.detectChanges();

    expect(component.displayItems).toEqual(NIVELES_CONFIGURACION);
    expect(component.desktopVisibleItems.map(item => item.label)).toEqual([
      'Configuración de Estructuras de la APM',
      'Configuración',
    ]);
    expect(component.desktopCollapsedItems).toEqual(NIVELES_CONFIGURACION.slice(0, 4));
    expect(fixture.nativeElement.querySelector('a[aria-label="Inicio"]')).toBeNull();
  });

  it('con showHome falso conserva únicamente el procedimiento en móvil y agrupa los niveles previos', () => {
    component.items = NIVELES_CONFIGURACION;
    component.showHome = false;

    expect(component.mobileVisibleItems.map(item => item.label)).toEqual(['Configuración']);
    expect(component.mobileCollapsedItems).toEqual(NIVELES_CONFIGURACION.slice(0, -1));
    expect(component.mobileCollapsedItems[0]).toEqual({ label: 'Inicio', href: '/panel' });
    expect(component.mobileCollapsedItems.slice(1).every(item => item.href === undefined)).toBeTrue();
  });

  it('permite ampliar exclusivamente las migas visibles y omitir sus tooltips', () => {
    component.items = NIVELES_CONFIGURACION;
    component.showHome = false;
    component.desktopVisibleItemMaxWidth = 'min(360px, 48vw)';
    component.showVisibleItemTooltips = false;
    fixture.detectChanges();

    expect(component.desktopVisibleItemMaxWidth).toBe('min(360px, 48vw)');
    expect(component.desktopVisibleItems.map(item => item.label)).toEqual([
      'Configuración de Estructuras de la APM',
      'Configuración',
    ]);
    expect(fixture.nativeElement.querySelectorAll('[siafTooltip]').length).toBe(0);
  });
});
