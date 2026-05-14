import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppService } from 'src/app.service';
import { AuthModule } from 'src/modules/auth/auth.module';
import { TicketsModule } from 'src/modules/tickets/tickets.module';
import { UserModule } from 'src/modules/user/user.module';
import { AppController } from './app.controller';
import { validate } from './env.validation';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: `${process.cwd()}/.env.development`,
      isGlobal: true,
      validate,
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule], // async module init happens before the global scope
      inject: [ConfigService],
      useFactory: (configServ: ConfigService) => {
        const uri = configServ.get<string>('MONGO_URI');
        console.log('Mongo', uri);
        return { uri };
      },
    }),
    TicketsModule,
    UserModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
