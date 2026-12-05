
import { test, expect } from '@playwright/test';
import { abrirTodoMVC } from '../../helpers/navegacion.js';
import { crearTarea } from '../../helpers/tareas.js';

test('PF-06: Editar, completar y limpiar tareas', async ({ page }) => {

  await test.step('Preparar las tres tareas', async () => {

    await abrirTodoMVC(page);

    await crearTarea(page, 'SQL');
    await crearTarea(page, 'Postman');
    await crearTarea(page, 'Python');

  });

  const tareas = page.locator('.todo-list li');

  const tareaSQL = tareas.filter({ hasText: 'SQL' });
  const tareaPostman = tareas.filter({ hasText: 'Postman' });
  const tareaPython = tareas.filter({ hasText: 'Python' });

  const checkboxSQL = tareaSQL.locator('.toggle');
  const checkboxPostman = tareaPostman.locator('.toggle');
  const checkboxPython = tareaPython.locator('.toggle');

  const contador = page.locator('.todo-count strong');
  const tituloSQL = tareaSQL.locator('label');
  const editor = tareaSQL.locator('.edit');  
  // RETO 1: Construir los localizadores necesarios.
  // Puedes empezar por el localizador de todas las tareas.


  await test.step('Editar SQL y completar Postman', async () => {

    await expect(tareas).toHaveCount(3);
    await expect(contador).toHaveText('3');
    await expect(checkboxSQL).not.toBeChecked();
    await expect(checkboxPostman).not.toBeChecked();
    await expect(checkboxPython).not.toBeChecked();
    // RETO 2: Comprobar el estado inicial.

    await tituloSQL.dblclick();
    await editor.fill('Repasar SQL');
    await editor.press('Enter');        
    // RETO 3: Editar SQL para que se llame Repasar SQL.

    await checkboxPostman.click();
    // RETO 4: Completar Postman.
    
    await expect(tareas).toHaveCount(3);
    await expect(contador).toHaveText('2');
    await expect(tituloSQL).toHaveText('Repasar SQL');
    await expect(checkboxSQL).not.toBeChecked();
    await expect(checkboxPostman).toBeChecked();
    await expect(checkboxPython).not.toBeChecked();
    // RETO 5: Comprobar los cambios.

  });

  await test.step('Limpiar completadas y verificar', async () => {

    const botonLimpiar = page.locator('.clear-completed')
    await expect(botonLimpiar).toBeVisible();
    await botonLimpiar.click();
    // RETO 6: Localizar y pulsar Clear completed.

    await expect(tareas).toHaveCount(2);
    await expect(contador).toHaveText('2');
    await expect(checkboxSQL).not.toBeChecked();
    await expect(checkboxPython).not.toBeChecked();
    await expect(botonLimpiar).toBeHidden();
    await expect(tareas.locator('label'))
    .toHaveText(['Repasar SQL', 'Python']);
    // RETO 7: Comprobar todas las condiciones finales.

  });

});
