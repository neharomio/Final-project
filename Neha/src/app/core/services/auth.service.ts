import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { User, LoginCredentials, SignUpData } from '../models/user.model';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly userKey = 'velvet_user';
  private readonly registeredUsersKey = 'velvet_registered_users';
  
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();

  constructor() {
    this.loadUser();
  }

  private loadUser(): void {
    try {
      const stored = localStorage.getItem(this.userKey);
      if (stored) {
        this.currentUserSubject.next(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load user session', e);
    }
  }

  private getRegisteredUsers(): any[] {
    try {
      const stored = localStorage.getItem(this.registeredUsersKey);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  private saveRegisteredUsers(users: any[]): void {
    localStorage.setItem(this.registeredUsersKey, JSON.stringify(users));
  }

  login(credentials: LoginCredentials): Observable<User> {
    const users = this.getRegisteredUsers();
    const found = users.find(u => u.email === credentials.email);
    
    // Auto-register a default admin user if the registered user list is empty
    if (!found && credentials.email === 'admin@velvet.com') {
      const defaultUser = {
        id: '1',
        name: 'Gabrielle Chanel',
        email: 'admin@velvet.com',
        phone: '+1 555-0199',
        memberSince: 'July 2026',
        preferredStyle: 'Haute Couture',
        address: '31 Rue Cambon',
        city: 'Paris',
        state: 'Île-de-France',
        postalCode: '75001',
        country: 'France'
      };
      users.push({ ...defaultUser, password: credentials.password || 'password' });
      this.saveRegisteredUsers(users);
      localStorage.setItem(this.userKey, JSON.stringify(defaultUser));
      this.currentUserSubject.next(defaultUser);
      return of(defaultUser);
    }
    
    if (found) {
      if (credentials.password && found.password !== credentials.password) {
        return throwError(() => new Error('Incorrect password.'));
      }
      
      const user: User = {
        id: found.id,
        name: found.name,
        email: found.email,
        phone: found.phone || '+1 555-0199',
        memberSince: found.memberSince || 'July 2026',
        preferredStyle: found.preferredStyle || 'Minimalist Luxury',
        address: found.address || '123 Avenue Montaigne',
        city: found.city || 'Paris',
        state: found.state || 'Paris',
        postalCode: found.postalCode || '75008',
        country: found.country || 'France'
      };
      
      localStorage.setItem(this.userKey, JSON.stringify(user));
      this.currentUserSubject.next(user);
      return of(user);
    }
    
    return throwError(() => new Error('Email not registered. Please sign up first.'));
  }

  signup(signUpData: SignUpData): Observable<User> {
    const users = this.getRegisteredUsers();
    const exists = users.some(u => u.email === signUpData.email);
    if (exists) {
      return throwError(() => new Error('Email is already registered.'));
    }
    
    const newUser = {
      id: Math.random().toString(36).substring(2, 11),
      name: signUpData.name,
      email: signUpData.email,
      password: signUpData.password || 'password',
      phone: '+1 555-0199',
      memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      preferredStyle: 'Luxury Vintage',
      address: '10 Downing St',
      city: 'London',
      state: 'England',
      postalCode: 'SW1A 2AA',
      country: 'United Kingdom'
    };
    
    users.push(newUser);
    this.saveRegisteredUsers(users);
    
    const userSession: User = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      memberSince: newUser.memberSince,
      preferredStyle: newUser.preferredStyle,
      address: newUser.address,
      city: newUser.city,
      state: newUser.state,
      postalCode: newUser.postalCode,
      country: newUser.country
    };
    
    localStorage.setItem(this.userKey, JSON.stringify(userSession));
    this.currentUserSubject.next(userSession);
    
    return of(userSession);
  }

  logout(): void {
    localStorage.removeItem(this.userKey);
    this.currentUserSubject.next(null);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isLoggedIn(): Observable<boolean> {
    return this.currentUser$.pipe(
      map(user => user !== null)
    );
  }
  
  updateProfile(updatedUser: User): void {
    localStorage.setItem(this.userKey, JSON.stringify(updatedUser));
    this.currentUserSubject.next(updatedUser);
    
    const users = this.getRegisteredUsers();
    const index = users.findIndex(u => u.id === updatedUser.id);
    if (index > -1) {
      users[index] = { ...users[index], ...updatedUser };
      this.saveRegisteredUsers(users);
    }
  }

  changePassword(email: string, currentPassword: string, newPassword: string): Observable<boolean> {
    const users = this.getRegisteredUsers();
    const index = users.findIndex(u => u.email === email);
    if (index > -1 && users[index].password === currentPassword) {
      users[index].password = newPassword;
      this.saveRegisteredUsers(users);
      return of(true);
    }
    return of(false);
  }
}
