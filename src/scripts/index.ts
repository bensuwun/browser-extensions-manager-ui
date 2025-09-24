import extensionsData from "../utils/data.json";
import { from, map, fromEvent } from 'rxjs';
import ExtensionModel from "./models/ExtensionModel";

// Wait for DOM to be fully loaded.
document.addEventListener("DOMContentLoaded", () => {
    // Register the function to run when the DOM is fully loaded.
    const extensionsList = document.getElementById("extensions-list");
    // Function to create and append extension elements to the DOM.
    from(extensionsData)
        .pipe(map(data => new ExtensionModel(
            data.logo,
            data.name,
            data.description,
            data.isActive
        )))
        .subscribe((extension: ExtensionModel) => {
            const extensionElement : HTMLDivElement = document.createElement("div");
            extensionElement.className = "extension-item";
            extensionElement.setAttribute('data-active', extension.isActive ? 'true' : 'false');

            extensionElement.innerHTML = `
                <div class="extension-info">
                    <img src="${extension.logo}" alt="extension icon" />
                    <div class="extension-info-text-group">
                        <h4 class="extension-name">${extension.name}</h4>
                        <p class="extension-desc">${extension.description}</p>
                    </div>
                </div>
                <div class="extension-actions">
                    <button type="button" class="btn btn-remove">Remove</button>
                    <label class="switch toggle-active">
                        <input name="toggle-active" type="checkbox" ${extension.isActive ? 'checked' : ''}>
                        <span class="slider round"></span>
                    </label>
                </div>
            `;
            extensionsList?.appendChild(extensionElement);
        });

    // Filter buttons functionality
    const filterButtons = document.querySelectorAll('#extensions-header-group .btn');
    filterButtons.forEach((btn : Element) => {
        fromEvent(btn, 'click').subscribe((event) => {
            // Remove 'active' class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));

            // Add 'active' class to the clicked button
            btn.classList.add('active');

            // Also handle filtering of current extensions
            const filter : string = btn.textContent?.toLowerCase();
            const currentExtensions : NodeListOf<Element> = document.querySelectorAll('.extension-item');
            currentExtensions.forEach((item: Element) => {
                // Check if the extension's state matches the current filter
                let itemActive : boolean = item.getAttribute('data-active') === 'true';
                if ((filter === 'active' && !itemActive) || (filter === 'inactive' && itemActive)) {
                    item.classList.add('hidden');
                }
                else {
                    item.classList.remove('hidden');
                }
            });
        });
    });

    // Register RxJS fromEvent for active toggle switches
    const toggleSwitches = document.querySelectorAll('.extension-item .toggle-active input[type="checkbox"]');
    toggleSwitches.forEach((input : Element) => {
        fromEvent(input, 'change').subscribe(() => {
            const extensionItem : Element | null = input.closest(".extension-item");
            const checkbox : HTMLInputElement = input as HTMLInputElement;
            extensionItem?.setAttribute('data-active', checkbox.checked ? 'true' : 'false');
        });
    });

    // Register RxJS fromEvent for remove extension buttons
    const removeExtensionButtons = document.querySelectorAll('.extension-item .btn-remove');
    removeExtensionButtons.forEach((item : Element) => {
        fromEvent(item, 'click').subscribe(() => {
            item.closest('.extension-item')?.remove();
        });
    });

    // Theme toggle button functionality
    const themeToggleBtn: Element | null = document.getElementById('theme-toggle');
    fromEvent(themeToggleBtn!, 'click').subscribe(() => {
        document.body.classList.toggle('dark');

        const isDarkMode = document.body.classList.contains('dark');
        const darkLogo = document.getElementById('logo-dark') as HTMLImageElement;
        const lightLogo = document.getElementById('logo') as HTMLImageElement;

        if (isDarkMode) {
            darkLogo.classList.remove('hidden');
            lightLogo.classList.add('hidden');
        }
        else {
            darkLogo.classList.add('hidden');
            lightLogo.classList.remove('hidden');
        }
    });
});