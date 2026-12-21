// src/categories/categories.service.ts
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { Category } from './category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  /**
   * "Programación Web" → "programacion-web"
   *
   * Es `static` a propósito: PostsService la va a reutilizar en la página 6
   * para generar el slug de los artículos, sin tener que inyectar todo
   * CategoriesService solo por una función de texto.
   */
  static generarSlug(texto: string): string {
    return texto
      .toLowerCase()
      .normalize('NFD')                 // separa cada letra de su tilde
      .replace(/[̀-ͯ]/g, '')  // elimina las tildes sueltas
      .replace(/[^a-z0-9]+/g, '-')      // todo lo demás pasa a guion
      .replace(/^-+|-+$/g, '');         // sin guiones al principio ni al final
  }

  async create(dto: CreateCategoryDto): Promise<Category> {
    const name = dto.name.trim();
    const slug = dto.slug?.trim() || CategoriesService.generarSlug(name);

    const existente = await this.categoryRepository.findOne({
      where: [{ name }, { slug }],
    });
    if (existente) {
      throw new ConflictException(
        existente.slug === slug
          ? `Ya existe una categoría con el slug "${slug}"`
          : `Ya existe una categoría llamada "${name}"`,
      );
    }

    const categoria = this.categoryRepository.create({
      name,
      slug,
      description: dto.description?.trim() ?? '',
      isActive: dto.isActive ?? true,
    });
    return this.categoryRepository.save(categoria);
  }

  async findAll(): Promise<Category[]> {
    return this.categoryRepository.find({ order: { name: 'ASC' } });
  }

  async findOne(id: string): Promise<Category> {
    const categoria = await this.categoryRepository.findOne({ where: { id } });
    if (!categoria) throw new NotFoundException(`No existe una categoría con el id ${id}`);
    return categoria;
  }

  /** Buscar por slug es lo que usa un frontend para /blog/categoria/programacion-web */
  async findBySlug(slug: string): Promise<Category> {
    const categoria = await this.categoryRepository.findOne({ where: { slug } });
    if (!categoria) throw new NotFoundException(`No existe una categoría con el slug "${slug}"`);
    return categoria;
  }

  async update(id: string, dto: UpdateCategoryDto): Promise<Category> {
    const categoria = await this.findOne(id);

    if (dto.name) {
      const name = dto.name.trim();
      // Not(id) = "otra categoría distinta de esta". Evita el falso conflicto
      // al guardar sin cambiar el nombre.
      const ocupado = await this.categoryRepository.findOne({ where: { name, id: Not(id) } });
      if (ocupado) throw new ConflictException(`Ya existe una categoría llamada "${name}"`);
      categoria.name = name;

      // Si cambió el nombre y no mandaron slug explícito, lo regeneramos.
      if (!dto.slug) categoria.slug = CategoriesService.generarSlug(name);
    }

    if (dto.slug) {
      const slug = dto.slug.trim();
      const ocupado = await this.categoryRepository.findOne({ where: { slug, id: Not(id) } });
      if (ocupado) throw new ConflictException(`Ya existe una categoría con el slug "${slug}"`);
      categoria.slug = slug;
    }

    if (dto.description !== undefined) categoria.description = dto.description.trim();
    if (dto.isActive !== undefined) categoria.isActive = dto.isActive;

    return this.categoryRepository.save(categoria);
  }

  async remove(id: string): Promise<void> {
    // Pedimos la relación para poder contar los posts.
    const categoria = await this.categoryRepository.findOne({
      where: { id },
      relations: ['posts'],
    });
    
    if (!categoria) throw new NotFoundException(`No existe una categoría con el id ${id}`);

    /*if (categoria.posts.length > 0) {
      throw new ConflictException(
        `No se puede eliminar: la categoría tiene ${categoria.posts.length} post(s). ` +
          'Desactívala o reasigna sus posts primero.',
      );
    }*/
    await this.categoryRepository.remove(categoria);
  }
}