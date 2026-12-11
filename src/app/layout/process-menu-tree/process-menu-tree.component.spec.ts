import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CATALOG_PROCESS_MENU_TREE } from '../../shared/utils/process-tree.util';
import { ProcessMenuTreeComponent } from './process-menu-tree.component';

describe('ProcessMenuTreeComponent', () => {
  let fixture: ComponentFixture<ProcessMenuTreeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ProcessMenuTreeComponent] }).compileComponents();
    fixture = TestBed.createComponent(ProcessMenuTreeComponent);
    fixture.componentRef.setInput('nodes', CATALOG_PROCESS_MENU_TREE);
    fixture.detectChanges();
  });

  it('muestra los antecesores al buscar la configuración de estructuras', () => {
    const component = fixture.componentInstance;
    component.onQuery('Configuración de Estructuras de la APM - Configuración');

    const procesos = component.filteredNodes[0];
    const programacion = procesos.children![0];
    const pmp = programacion.children![0];
    const configuracion = pmp.children![0];

    expect(procesos.label).toBe('Procesos presupuesto');
    expect(programacion.label).toBe('Programación Multianual, Formulación y Aprobación Presupuestaria');
    expect(pmp.label).toBe('Programación Multianual Presupuestaria - PMP');
    expect(configuracion.label).toBe('Configuración de Estructuras de la APM - Configuración');
  });

  it('mantiene los niveles del proceso contraídos inicialmente', () => {
    const component = fixture.componentInstance;
    const procesos = CATALOG_PROCESS_MENU_TREE[0];
    const programacion = procesos.children![0];
    const pmp = programacion.children![0];

    expect(component.isExpanded(procesos)).toBeFalse();
    expect(component.isExpanded(programacion)).toBeFalse();
    expect(component.isExpanded(pmp)).toBeFalse();
  });

  it('muestra los tres procedimientos de estructuras al mismo nivel', () => {
    const pmp = CATALOG_PROCESS_MENU_TREE[0].children![0].children![0];

    expect(pmp.children!.map(node => node.label)).toEqual([
      'Configuración de Estructuras de la APM - Configuración',
      'Configuración de Estructuras de la APM - Documentos y Registros',
      'Configuración de Estructuras de la APM - Consultas y Reportes',
    ]);
  });

  it('emite la nueva ruta al seleccionar Configuración', () => {
    const component = fixture.componentInstance;
    const selected: string[] = [];
    component.nodeSelected.subscribe(node => selected.push(node.moduleRoute ?? ''));
    const [configuracion] = CATALOG_PROCESS_MENU_TREE[0].children![0].children![0].children!;
    component.activate(configuracion);

    expect(selected).toEqual(['/procesos/configuracion-estructuras-apm']);
  });

  it('mantiene los procedimientos aún no implementados sin ruta ni indicador de próximo desarrollo', () => {
    const [, documentos, consultas] = CATALOG_PROCESS_MENU_TREE[0].children![0].children![0].children!;

    expect(documentos.moduleRoute).toBeUndefined();
    expect(documentos.comingSoon).toBeUndefined();
    expect(consultas.moduleRoute).toBeUndefined();
    expect(consultas.comingSoon).toBeUndefined();
  });
});
